import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

process.env.DISABLE_AUTO_LISTEN = '1';

const { app } = await import('../server/index');
const { initDatabase, pool } = await import('../server/db');

describe('Auth Registration & Onboarding Integration Tests', () => {
  const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const testEmail = `integration-${uniqueSuffix}@example.test`;
  const testPassword = 'StrongPassword123!';
  let registeredToken = '';
  let registeredUserId = 0;
  let registeredUsername = '';

  before(async () => {
    await initDatabase();
  });

  after(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
    await pool.end();
  });

  it('Test 1: POST /api/auth/register with valid data returns 201 and grants 250 signup credits', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        full_name: 'Aarav Sharma',
        email: testEmail,
        password: testPassword,
      });

    assert.equal(res.status, 201);
    assert.ok(res.body.token, 'JWT token should be returned');
    assert.equal(res.body.user.email, testEmail);
    assert.equal(res.body.user.name, 'Aarav Sharma');
    assert.ok(res.body.user.username?.startsWith('aarav-sharma-'));
    assert.equal(res.body.user.creditBalance, 250);

    registeredToken = res.body.token;
    registeredUserId = res.body.user.id;
    registeredUsername = res.body.user.username;

    const ledgerRes = await pool.query<{ delta: number; reason: string }>(
      'SELECT delta, reason FROM credit_ledger WHERE user_id = $1',
      [registeredUserId]
    );
    assert.equal(ledgerRes.rows.length, 1);
    assert.equal(ledgerRes.rows[0].delta, 250);
    assert.equal(ledgerRes.rows[0].reason, 'signup_bonus');
  });

  it('Test 2: POST /api/auth/register with duplicate email returns 409', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        full_name: 'Duplicate User',
        email: testEmail,
        password: testPassword,
      });

    assert.equal(res.status, 409);
    assert.ok(res.body.error);
  });

  it('Test 3: PUT /api/auth/onboard with missing required fields returns 400', async () => {
    const res = await request(app)
      .put('/api/auth/onboard')
      .set('Authorization', `Bearer ${registeredToken}`)
      .send({
        role: 'athlete',
        sport_category: 'Racquet Sports',
        sport: 'Badminton',
        // level, city, and country intentionally omitted
      });

    assert.equal(res.status, 400);
    assert.ok(res.body.error);
  });

  it('Test 4: PUT /api/auth/onboard with valid fields persists profile and exposes public profile', async () => {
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
    assert.equal(res.body.user.sportCategory, 'Racquet Sports');
    assert.equal(res.body.user.sport, 'Badminton');
    assert.equal(res.body.user.level, 'Semi-Pro');
    assert.equal(res.body.user.city, 'Pune');
    assert.equal(res.body.user.country, 'India');

    const profileRes = await request(app).get(`/api/profiles/${registeredUsername}`);
    assert.equal(profileRes.status, 200);
    assert.equal(profileRes.body.profile.username, registeredUsername);
    assert.equal(profileRes.body.profile.city, 'Pune');
  });
});
