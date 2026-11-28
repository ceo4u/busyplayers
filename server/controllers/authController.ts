import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { COOKIE_NAME, JWT_SECRET, VALID_ROLES } from '../config';
import { pool } from '../db';
import {
  DbUserRow,
  findUserByEmail,
  findUserById,
  findUserByUsername,
  insertCreditLedgerEntry,
  insertRegisteredUser,
  listRegisteredProfiles,
  updateUnverifiedUserRegistration,
  updateUserCreditBalance,
  updateUserOnboarding,
  usernameExists,
  verifyUserOtpAtomic,
  Queryable,
} from '../db/queries/authQueries';
import { sendOtpEmail, sendWelcomeEmail } from '../utils/mailer';

export interface AuthenticatedRequest extends Request {
  authUserId?: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const OTP_CODE_REGEX = /^\d{6}$/;
const OTP_EXPIRY_MINUTES = 10;
const SIGNUP_BONUS_CREDITS = 250;

export function serializeUser(row: DbUserRow) {
  return {
    id: row.id,
    role: row.role,
    name: row.full_name,
    fullName: row.full_name,
    username: row.username,
    email: row.email,
    sportCategory: row.sport_category,
    sport: row.sport ?? '',
    level: row.level ?? row.program_level,
    gradYear: row.grad_year,
    programLevel: row.program_level ?? row.level,
    city: row.city,
    country: row.country,
    creditBalance: row.credit_balance ?? 0,
    createdAt: row.created_at,
    lastLoginAt: row.last_login_at,
  };
}

export function serializePublicProfile(row: DbUserRow) {
  return {
    id: row.id,
    role: row.role,
    fullName: row.full_name,
    username: row.username,
    sportCategory: row.sport_category,
    sport: row.sport ?? '',
    level: row.level ?? row.program_level,
    city: row.city,
    country: row.country,
    createdAt: row.created_at,
  };
}

export function signSessionToken(user: DbUserRow, rememberMe = true): string {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      username: user.username,
    },
    JWT_SECRET,
    { expiresIn: rememberMe ? '30d' : '1d' }
  );
}

export function setSessionCookie(res: Response, token: string, rememberMe = true): void {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    ...(rememberMe ? { maxAge: 30 * 24 * 60 * 60 * 1000 } : {}),
  });
}

export async function generateUniqueUsername(
  fullName: string,
  db: Queryable = pool
): Promise<string> {
  const baseSlug = fullName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28) || 'player';

  for (let attempt = 0; attempt < 10; attempt += 1) {
    const digits = crypto.randomInt(1000, 10000);
    const candidate = `${baseSlug}-${digits}`;
    const taken = await usernameExists(candidate, db);
    if (!taken) {
      return candidate;
    }
  }

  return `${baseSlug}-${crypto.randomInt(100000, 999999)}`;
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  const cookieToken = req.cookies?.[COOKIE_NAME];
  const token = bearerToken || cookieToken;

  if (!token) {
    res.status(401).json({ error: 'Authentication required. Please log in.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { sub?: number | string };
    const userId = Number(decoded?.sub);
    if (!Number.isInteger(userId) || userId <= 0) {
      res.status(401).json({ error: 'Invalid authentication token.' });
      return;
    }
    req.authUserId = userId;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

export async function registerUser(req: Request, res: Response): Promise<void> {
  const rawFullName = req.body?.full_name ?? req.body?.fullName;
  const rawEmail = req.body?.email;
  const rawPassword = req.body?.password;

  const fullName = String(rawFullName || '').trim();
  if (fullName.length < 2) {
    res.status(400).json({ error: 'Full name must be at least 2 characters.' });
    return;
  }

  const email = String(rawEmail || '').trim().toLowerCase();
  if (!EMAIL_REGEX.test(email)) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }

  const password = String(rawPassword || '');
  if (!STRONG_PASSWORD_REGEX.test(password)) {
    res.status(400).json({
      error:
        'Password must be at least 8 characters and include 1 uppercase, 1 lowercase, 1 number, and 1 special character (@$!%*?&).',
    });
    return;
  }

  try {
    const existing = await findUserByEmail(email);
    if (existing && existing.is_verified) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const otpCode = crypto.randomInt(100000, 1000000).toString();

    if (existing && !existing.is_verified) {
      const username = existing.username || (await generateUniqueUsername(fullName));
      await updateUnverifiedUserRegistration({
        userId: existing.id,
        fullName,
        username,
        passwordHash,
        otpCode,
        otpExpiresMinutes: OTP_EXPIRY_MINUTES,
      });
    } else {
      const username = await generateUniqueUsername(fullName);
      await insertRegisteredUser({
        fullName,
        username,
        email,
        passwordHash,
        role: 'pending',
        isVerified: false,
        otpCode,
        otpExpiresMinutes: OTP_EXPIRY_MINUTES,
      });
    }

    await sendOtpEmail(email, fullName, otpCode);

    res.status(200).json({ message: 'OTP sent to email. Please verify.' });
  } catch (err) {
    const pgErr = err as { code?: string };
    if (pgErr?.code === '23505') {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed due to a server error.' });
  }
}

export async function verifyOtp(req: Request, res: Response): Promise<void> {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const otp = String(req.body?.otp || '').trim();

  if (!EMAIL_REGEX.test(email) || !OTP_CODE_REGEX.test(otp)) {
    res.status(400).json({ error: 'Valid email and 6-digit OTP code are required.' });
    return;
  }

  const client = await pool.connect();
  let inTransaction = false;

  try {
    const existing = await findUserByEmail(email, client);
    if (!existing) {
      res.status(400).json({ error: 'Invalid email or verification code.' });
      return;
    }
    if (existing.is_verified) {
      res.status(400).json({ error: 'This email is already verified. Please log in.' });
      return;
    }
    if (existing.otp_code !== otp) {
      res.status(400).json({ error: 'Invalid verification code.' });
      return;
    }
    if (!existing.otp_expires_at || new Date(existing.otp_expires_at).getTime() <= Date.now()) {
      res.status(400).json({ error: 'Verification code has expired. Please request a new OTP.' });
      return;
    }

    await client.query('BEGIN');
    inTransaction = true;

    const verifiedUser = await verifyUserOtpAtomic(
      { userId: existing.id, otpCode: otp },
      client
    );
    if (!verifiedUser) {
      await client.query('ROLLBACK');
      inTransaction = false;
      res.status(400).json({ error: 'Invalid or expired verification code.' });
      return;
    }

    await insertCreditLedgerEntry(
      {
        userId: verifiedUser.id,
        delta: SIGNUP_BONUS_CREDITS,
        reason: 'signup_bonus',
        referenceId: `signup_${verifiedUser.id}`,
      },
      client
    );

    const creditedUser = await updateUserCreditBalance(
      verifiedUser.id,
      SIGNUP_BONUS_CREDITS,
      client
    );

    await client.query('COMMIT');
    inTransaction = false;

    const token = signSessionToken(creditedUser, true);
    setSessionCookie(res, token, true);

    // Fire-and-forget welcome email after successful OTP verification
    sendWelcomeEmail(
      creditedUser.email,
      creditedUser.full_name,
      creditedUser.username ?? ''
    ).catch((err) => {
      console.error(
        '[mailer] Failed to send welcome email to',
        creditedUser.email,
        '—',
        err?.message ?? err
      );
    });

    res.status(200).json({
      token,
      user: serializeUser(creditedUser),
    });
  } catch (err) {
    if (inTransaction) {
      try {
        await client.query('ROLLBACK');
      } catch (rollbackErr) {
        console.error('Verify OTP rollback failed:', rollbackErr);
      }
    }

    console.error('Verify OTP error:', err);
    res.status(500).json({ error: 'Could not verify OTP due to a server error.' });
  } finally {
    client.release();
  }
}

export async function onboardUser(
  req: AuthenticatedRequest,
  res: Response
): Promise<void> {
  const userId = req.authUserId;
  if (!userId) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const rawRole = String(req.body?.role || '').trim().toLowerCase();
  const normalizedRole = rawRole === 'player' ? 'athlete' : rawRole;
  const sportCategory = String(req.body?.sport_category ?? req.body?.sportCategory ?? '').trim();
  const sport = String(req.body?.sport || '').trim();
  const level = String(req.body?.level || '').trim();
  const city = String(req.body?.city || '').trim();
  const country = String(req.body?.country || '').trim();

  if (!VALID_ROLES.has(normalizedRole)) {
    res.status(400).json({ error: 'Role must be athlete, coach, or academy.' });
    return;
  }

  if (!sportCategory || !sport || !level || !city || !country) {
    res.status(400).json({
      error: 'All onboarding fields (role, sport_category, sport, level, city, country) are required.',
    });
    return;
  }

  try {
    const existing = await findUserById(userId);
    if (!existing) {
      res.status(404).json({ error: 'User account not found.' });
      return;
    }

    const updated = await updateUserOnboarding({
      userId,
      role: normalizedRole as 'athlete' | 'coach' | 'academy',
      sportCategory,
      sport,
      level,
      city,
      country,
    });

    if (!updated) {
      res.status(404).json({ error: 'User account not found.' });
      return;
    }

    const token = signSessionToken(updated, true);
    setSessionCookie(res, token, true);

    res.status(200).json({
      token,
      user: serializeUser(updated),
    });
  } catch (err) {
    console.error('Onboard error:', err);
    res.status(500).json({ error: 'Could not complete onboarding. Please try again.' });
  }
}

export async function getRegisteredProfiles(req: Request, res: Response): Promise<void> {
  try {
    const role = typeof req.query.role === 'string' ? req.query.role.trim() : undefined;
    const sport = typeof req.query.sport === 'string' ? req.query.sport.trim() : undefined;
    const search = typeof req.query.q === 'string' ? req.query.q.trim() : undefined;
    const limit = typeof req.query.limit === 'string' ? Number(req.query.limit) : 50;

    const rows = await listRegisteredProfiles({ role, sport, search, limit });
    res.json({ profiles: rows.map(serializePublicProfile) });
  } catch (err) {
    console.error('List profiles error:', err);
    res.status(500).json({ error: 'Could not load registered profiles.' });
  }
}

export async function getPublicProfile(req: Request, res: Response): Promise<void> {
  try {
    const username = String(req.params.username || '').trim();
    if (!username) {
      res.status(400).json({ error: 'Username is required.' });
      return;
    }

    const user = await findUserByUsername(username);
    if (!user) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }

    res.json({ profile: serializePublicProfile(user) });
  } catch (err) {
    console.error('Public profile fetch error:', err);
    res.status(500).json({ error: 'Could not load profile.' });
  }
}
