import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

process.env.DISABLE_AUTO_LISTEN = '1';

const { app } = await import('../server/index');
const { initDatabase, pool } = await import('../server/db');

describe('Auth OTP Registration & Onboarding Integration Tests', () => {
  const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const testEmail = `integration-${uniqueSuffix}@example.test`;
  const strongPassword = 'StrongPassword1!';
  let registeredToken = '';
  let registeredUserId = 0;
  let registeredUsername = '';
  let currentOtp = '';

  before(async () => {
    await initDatabase();
  });

  after(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
    await pool.end();
  });

  it('Test 1: POST /api/auth/register rejects weak password with 400', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        full_name: 'Aarav Sharma',
        email: testEmail,
        password: 'weakpassword',
      });

    assert.equal(res.status, 400);
    assert.ok(res.body.error);
  });

  it('Test 2: POST /api/auth/register creates unverified user with OTP and 0 credits (returns 200)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        full_name: 'Aarav Sharma',
        email: testEmail,
        password: strongPassword,
      });

    assert.equal(res.status, 200);
    assert.equal(res.body.message, 'OTP sent to email. Please verify.');
    assert.equal(res.body.token, undefined);

    const userRes = await pool.query<{
      id: number;
      is_verified: boolean;
      otp_code: string | null;
      credit_balance: number;
      username: string;
    }>(
      'SELECT id, is_verified, otp_code, credit_balance, username FROM users WHERE email = $1',
      [testEmail]
    );
    assert.equal(userRes.rows.length, 1);
    assert.equal(userRes.rows[0].is_verified, false);
    assert.equal(userRes.rows[0].credit_balance, 0);
    assert.match(String(userRes.rows[0].otp_code), /^\d{6}$/);

    registeredUserId = userRes.rows[0].id;
    registeredUsername = userRes.rows[0].username;
    currentOtp = userRes.rows[0].otp_code!;

    const ledgerRes = await pool.query(
      'SELECT id FROM credit_ledger WHERE user_id = $1',
      [registeredUserId]
    );
    assert.equal(ledgerRes.rows.length, 0);
  });

  it('Test 3: Re-registering unverified email updates details and generates a fresh OTP (returns 200)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        full_name: 'Aarav Updated',
        email: testEmail,
        password: strongPassword,
      });

    assert.equal(res.status, 200);
    const userRes = await pool.query<{ full_name: string; otp_code: string | null }>(
      'SELECT full_name, otp_code FROM users WHERE email = $1',
      [testEmail]
    );
    assert.equal(userRes.rows[0].full_name, 'Aarav Updated');
    assert.match(String(userRes.rows[0].otp_code), /^\d{6}$/);
    currentOtp = userRes.rows[0].otp_code!;
  });

  it('Test 4: POST /api/auth/verify-otp rejects wrong OTP with 400', async () => {
    const wrongOtp = currentOtp === '000000' ? '999999' : '000000';
    const res = await request(app)
      .post('/api/auth/verify-otp')
      .send({ email: testEmail, otp: wrongOtp });

    assert.equal(res.status, 400);
    assert.ok(res.body.error);
  });

  it('Test 5: POST /api/auth/verify-otp verifies user, clears OTP, and grants +250 credits atomically', async () => {
    const res = await request(app)
      .post('/api/auth/verify-otp')
      .send({ email: testEmail, otp: currentOtp });

    assert.equal(res.status, 200);
    assert.ok(res.body.token, 'JWT token should be returned after OTP verification');
    assert.equal(res.body.user.email, testEmail);
    assert.equal(res.body.user.fullName, 'Aarav Updated');
    assert.equal(res.body.user.creditBalance, 250);
    registeredToken = res.body.token;

    const userRes = await pool.query<{
      is_verified: boolean;
      otp_code: string | null;
      otp_expires_at: Date | null;
      credit_balance: number;
    }>(
      'SELECT is_verified, otp_code, otp_expires_at, credit_balance FROM users WHERE id = $1',
      [registeredUserId]
    );
    assert.equal(userRes.rows[0].is_verified, true);
    assert.equal(userRes.rows[0].otp_code, null);
    assert.equal(userRes.rows[0].otp_expires_at, null);
    assert.equal(userRes.rows[0].credit_balance, 250);

    const ledgerRes = await pool.query<{ delta: number; reason: string }>(
      'SELECT delta, reason FROM credit_ledger WHERE user_id = $1',
      [registeredUserId]
    );
    assert.equal(ledgerRes.rows.length, 1);
    assert.equal(ledgerRes.rows[0].delta, 250);
    assert.equal(ledgerRes.rows[0].reason, 'signup_bonus');
  });

  it('Test 6: POST /api/auth/register returns 409 for already verified email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        full_name: 'Duplicate User',
        email: testEmail,
        password: strongPassword,
      });

    assert.equal(res.status, 409);
    assert.ok(res.body.error);
  });

  it('Test 7: PUT /api/auth/onboard with missing required fields returns 400', async () => {
    const res = await request(app)
      .put('/api/auth/onboard')
      .set('Authorization', `Bearer ${registeredToken}`)
      .send({
        role: 'athlete',
        sport_category: 'Racquet Sports',
        sport: 'Badminton',
      });

    assert.equal(res.status, 400);
    assert.ok(res.body.error);
  });

  it('Test 8: PUT /api/auth/onboard with valid fields persists profile and exposes public profile', async () => {
    const res = await request(app)
      .put('/api/auth/onboard')
      .set('Authorization', `Bearer ${registeredToken}`)
      .send({
        role: 'athlete',
        sport_category: 'Racquet Sports',
        sport: 'Badminton',
        level: 'Semi-Pro',
        city: 'Pune',
        country: 'India',
      });

    assert.equal(res.status, 200);
    assert.equal(res.body.user.role, 'athlete');
    assert.equal(res.body.user.city, 'Pune');

    const profileRes = await request(app).get(`/api/profiles/${registeredUsername}`);
    assert.equal(profileRes.status, 200);
    assert.equal(profileRes.body.profile.username, registeredUsername);
  });
});
