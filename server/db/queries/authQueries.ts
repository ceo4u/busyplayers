import type { Pool, PoolClient } from 'pg';
import { pool } from '../../db';

export type Queryable = Pool | PoolClient;

export type UserRole = 'pending' | 'athlete' | 'coach' | 'academy';

export interface DbUserRow {
  id: number;
  role: UserRole;
  full_name: string;
  username: string | null;
  email: string;
  password_hash: string;
  sport_category: string | null;
  sport: string | null;
  career_level: string | null;
  level: string | null;
  grad_year: string | null;
  program_level: string | null;
  city: string | null;
  country: string | null;
  credit_balance: number;
  created_at: Date;
  last_login_at: Date | null;
}

export interface CreditLedgerRow {
  id: number;
  user_id: number;
  delta: number;
  reason: string;
  reference_id: string | null;
  created_at: Date;
}

export async function findUserIdByEmail(
  email: string,
  db: Queryable = pool
): Promise<{ id: number } | null> {
  const res = await db.query<{ id: number }>('SELECT id FROM users WHERE email = $1 LIMIT 1', [
    email,
  ]);
  return res.rows[0] ?? null;
}

export async function findUserByEmail(
  email: string,
  db: Queryable = pool
): Promise<DbUserRow | null> {
  const res = await db.query<DbUserRow>('SELECT * FROM users WHERE email = $1 LIMIT 1', [email]);
  return res.rows[0] ?? null;
}

export async function findUserById(
  id: number,
  db: Queryable = pool
): Promise<DbUserRow | null> {
  const res = await db.query<DbUserRow>('SELECT * FROM users WHERE id = $1 LIMIT 1', [id]);
  return res.rows[0] ?? null;
}

export async function findUserByUsername(
  username: string,
  db: Queryable = pool
): Promise<DbUserRow | null> {
  const res = await db.query<DbUserRow>(
    'SELECT * FROM users WHERE LOWER(username) = LOWER($1) LIMIT 1',
    [username]
  );
  return res.rows[0] ?? null;
}

export async function usernameExists(
  username: string,
  db: Queryable = pool
): Promise<boolean> {
  const res = await db.query<{ id: number }>(
    'SELECT id FROM users WHERE LOWER(username) = LOWER($1) LIMIT 1',
    [username]
  );
  return res.rows.length > 0;
}

export async function insertRegisteredUser(
  params: {
    fullName: string;
    username: string;
    email: string;
    passwordHash: string;
    role?: UserRole;
    sport?: string | null;
    gradYear?: string | null;
    programLevel?: string | null;
  },
  db: Queryable = pool
): Promise<DbUserRow> {
  const res = await db.query<DbUserRow>(
    `INSERT INTO users (
       role, full_name, username, email, password_hash, sport, grad_year, program_level, credit_balance, last_login_at
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 0, NOW())
     RETURNING *`,
    [
      params.role ?? 'pending',
      params.fullName,
      params.username,
      params.email,
      params.passwordHash,
      params.sport ?? null,
      params.gradYear ?? null,
      params.programLevel ?? null,
    ]
  );
  return res.rows[0];
}

export async function insertCreditLedgerEntry(
  params: {
    userId: number;
    delta: number;
    reason: string;
    referenceId?: string | null;
  },
  db: Queryable = pool
): Promise<CreditLedgerRow> {
  const res = await db.query<CreditLedgerRow>(
    `INSERT INTO credit_ledger (user_id, delta, reason, reference_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [params.userId, params.delta, params.reason, params.referenceId ?? null]
  );
  return res.rows[0];
}

export async function updateUserCreditBalance(
  userId: number,
  balance: number,
  db: Queryable = pool
): Promise<DbUserRow> {
  const res = await db.query<DbUserRow>(
    `UPDATE users SET credit_balance = $1 WHERE id = $2 RETURNING *`,
    [balance, userId]
  );
  return res.rows[0];
}

export async function updateUserOnboarding(
  params: {
    userId: number;
    role: 'athlete' | 'coach' | 'academy';
    sportCategory: string;
    sport: string;
    level: string;
    city: string;
    country: string;
  },
  db: Queryable = pool
): Promise<DbUserRow | null> {
  const res = await db.query<DbUserRow>(
    `UPDATE users
     SET role = $2,
         sport_category = $3,
         sport = $4,
         level = $5,
         program_level = $5,
         city = $6,
         country = $7
     WHERE id = $1
     RETURNING *`,
    [
      params.userId,
      params.role,
      params.sportCategory,
      params.sport,
      params.level,
      params.city,
      params.country,
    ]
  );
  return res.rows[0] ?? null;
}

export async function listRegisteredProfiles(
  filters: {
    role?: string;
    sport?: string;
    search?: string;
    limit?: number;
  } = {},
  db: Queryable = pool
): Promise<DbUserRow[]> {
  const clauses: string[] = ["role IN ('athlete', 'coach', 'academy')", 'username IS NOT NULL'];
  const values: Array<string | number> = [];

  if (filters.role && ['athlete', 'coach', 'academy'].includes(filters.role)) {
    values.push(filters.role);
    clauses.push(`role = $${values.length}`);
  }
  if (filters.sport) {
    values.push(filters.sport);
    clauses.push(`LOWER(sport) = LOWER($${values.length})`);
  }
  if (filters.search) {
    values.push(`%${filters.search}%`);
    clauses.push(
      `(full_name ILIKE $${values.length} OR username ILIKE $${values.length} OR COALESCE(city, '') ILIKE $${values.length} OR COALESCE(country, '') ILIKE $${values.length})`
    );
  }

  const limit = Math.min(Math.max(filters.limit ?? 50, 1), 100);
  values.push(limit);

  const res = await db.query<DbUserRow>(
    `SELECT * FROM users
     WHERE ${clauses.join(' AND ')}
     ORDER BY created_at DESC
     LIMIT $${values.length}`,
    values
  );
  return res.rows;
}
