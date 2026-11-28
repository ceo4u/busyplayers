# BusyPlayers — Hostingial Production Deployment Guide

Complete production deployment guide for **BusyPlayers** (`https://busyplayers.com`) on **Hostingial Shared Hosting**, verified directly against the repository source code.

---

## 1. Final Project Architecture

- **Frontend:** React 18 (`react@18.3.1`, `react-router-dom@6.28.0`) + TypeScript + Tailwind CSS, bundled by Vite 7 (`dist/`).
- **Backend:** Express 5 (`express@5.3.0`) in `server/index.ts`, executed at runtime via `tsx` from the root entry point `server.js`.
- **Database:** Neon PostgreSQL via `pg` (`server/db.ts`), configured with `DATABASE_URL` and SSL (`rejectUnauthorized: false`).
- **Production Serving Model:** Single Node.js process serving:
  - `/api/*` REST & JWT cookie authentication routes (`bp_session`)
  - `/assets/*` hashed Vite assets (`1y` immutable cache in production)
  - `dist/` static files (`/images/*`, etc.)
  - SPA fallback (`GET` non-`/api` routes → `dist/index.html`)

---

## 2. Modified Files

| File | Summary of Production Changes |
|---|---|
| `package.json` | Added `"engines": { "node": ">=18.0.0" }`, updated `"start": "node --import tsx server/index.ts"`, moved `tsx` into `dependencies` so `npm install --omit=dev` / production installs still work |
| `server/index.ts` | Added production `HOST` binding (`0.0.0.0` when `NODE_ENV=production`), required `JWT_SECRET` in production (no dev fallback), `app.set('trust proxy', 1)`, security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Referrer-Policy`, `Strict-Transport-Security`), `import.meta.url`-relative `dist/` path resolution, static asset caching, graceful `SIGTERM`/`SIGINT` shutdown, and `unhandledRejection`/`uncaughtException` guards |
| `server/db.ts` | Added `pool.on('error', ...)` handler to log background Neon pool errors safely |
| `.env.example` | Updated template documenting `DATABASE_URL`, `JWT_SECRET`, `PORT`, and `NODE_ENV` |

---

## 3. Newly Created Files

| File | Purpose |
|---|---|
| `server.js` | Root ESM startup file for Hostingial (`register()` from `'tsx/esm/api'` + `await import('./server/index.ts')`) |
| `.nvmrc` | Pins recommended LTS Node.js version (`18`) |
| `HOSTINGIAL-PRODUCTION-DEPLOYMENT.md` | Complete Hostingial production deployment & operations guide |

---

## 4. Required Node.js Version

- **Minimum Required:** Node.js `>=18.0.0` (Node **18 LTS** or **20 LTS** recommended on Hostingial).
- **Important:** Do **NOT** use Hostingial's default `NodeJS 10.24.1` — Node 10 cannot load ESM (`"type": "module"`), `node:` built-in imports, Express 5, or `tsx`. Seeing `"It works! NodeJS 10.24.1"` means the Hostingial Node.js selector is still on Node 10 or failed to boot the startup file.

---

## 5. Exact Installation Commands

Install all dependencies (needed to build the Vite frontend and run the server):

```bash
npm install
```

*(If installing on a pre-built server where `dist/` already exists, `npm install --omit=dev` also works because `tsx` is in `dependencies`, though `npm install` is required when running `npm run build` on the host.)*

---

## 6. Exact Build Command

```bash
npm run build
```

This runs `tsc -b && vite build` and generates `dist/index.html`, `dist/assets/*`, and `dist/images/*`.

---

## 7. Exact Start Command

```bash
npm start
```

(`package.json` runs `node --import tsx server/index.ts`. Hostingial's Node.js Application Manager runs the startup file `server.js`, which loads `tsx/esm/api` and executes `server/index.ts`.)

---

## 8. Exact Hostingial Application Settings

Configure these exact values in Hostingial's **Setup Node.js App** manager:

| Setting | Value |
|---|---|
| **Node.js version** | `18.x` or `20.x` (must be `>=18.0.0`, NOT `10.24.1`) |
| **Application mode** | `Production` |
| **Application root** | `repositories/busyplayers` |
| **Application URL / Domain** | `busyplayers.com` |
| **Application startup file** | `server.js` |

After saving settings in Hostingial, click **Run NPM Install**, run the build (`npm run build`) via Hostingial terminal / SSH, and click **Restart**.

---

## 9. All Required Environment Variables

Set these in Hostingial's Node.js Application Manager (Environment Variables section):

| Variable | Value / Notes |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Your Neon PostgreSQL connection string (`postgresql://...?sslmode=require`) |
| `JWT_SECRET` | Strong random secret (64+ characters; required in production — server refuses to boot without it) |
| `PORT` | Provided automatically by Hostingial (do not hardcode unless required by panel) |

Never commit `.env` to Git (already listed in `.gitignore`).

---

## 10. Database Configuration

- `server/db.ts` reads `process.env.DATABASE_URL` and connects to Neon PostgreSQL with `ssl: { rejectUnauthorized: false }`.
- `initDatabase()` automatically verifies/creates `users` and `password_resets` tables and indexes on startup without deleting or overwriting existing records.
- Ensure Hostingial's firewall allows outbound TCP connections to your Neon host on port `5432`.

---

## 11. GitHub Deployment Workflow

```bash
# 1. Enter the application directory on Hostingial
cd ~/repositories/busyplayers

# 2. Pull the latest production commit from GitHub
git pull origin main

# 3. Install dependencies and build the Vite frontend
npm install
npm run build

# 4. Restart the Node.js application in Hostingial's Node.js App Manager
```

---

## 12. How to Restart the Application

- In Hostingial cPanel / DirectAdmin → **Setup Node.js App** → locate `repositories/busyplayers` → click **Restart** (or **Stop App** then **Start App**).
- If using cPanel terminal with Passenger (`tmp/restart.txt`), touching `tmp/restart.txt` also triggers a reload if Passenger is enabled:

```bash
mkdir -p ~/repositories/busyplayers/tmp
touch ~/repositories/busyplayers/tmp/restart.txt
```

---

## 13. How to Troubleshoot Deployment Errors

| Symptom | Root Cause | Fix |
|---|---|---|
| Domain shows `"It works! NodeJS 10.24.1"` | Node.js version is set to 10.24.1, wrong Application Root, or `server.js` failed on boot | Switch Node.js version to `18.x` or `20.x`, set Application Root to `repositories/busyplayers`, set Startup File to `server.js`, verify `DATABASE_URL` and `JWT_SECRET` are set, and click **Restart** |
| Server exits immediately (`JWT_SECRET environment variable is required`) | `NODE_ENV=production` is set without `JWT_SECRET` | Add a strong `JWT_SECRET` in Hostingial Environment Variables |
| Server exits with `DATABASE_URL environment variable is required` | Missing `DATABASE_URL` env var | Add `DATABASE_URL` in Hostingial Environment Variables |
| API works, homepage shows blank/404 | `dist/` folder was not built on server | Run `npm run build` inside `repositories/busyplayers`, then restart |
| Login cookies not persisting | Site accessed over `http://` while `NODE_ENV=production` sets `secure: true` cookies | Ensure SSL / HTTPS is active for `https://busyplayers.com` |
| `ERR_REQUIRE_ESM` in Passenger logs | Hostingial's Passenger loader attempted CommonJS `require()` on ESM `server.js` | Upgrade Node/Passenger in Hostingial or verify ESM startup support with Hostingial support |

---

## 14. How to Verify the Live Domain

After restarting in Hostingial:

```bash
# 1. Check backend API & Neon DB health
curl -i https://busyplayers.com/api/health

# 2. Check frontend HTML loads (not "It works! NodeJS")
curl -i https://busyplayers.com/

# 3. Check SPA client-side route fallback
curl -i https://busyplayers.com/app/athletes

# 4. Check unauthenticated auth endpoint returns JSON 401
curl -i https://busyplayers.com/api/auth/me
```

Expected results:
- `/api/health` → `200 OK` with `{"ok":true,"database":"neon-postgresql",...}`
- `/` → `200 OK` with `<!doctype html>` and `<div id="root"></div>`
- `/app/athletes` → `200 OK` with `<!doctype html>`
- `/api/auth/me` → `401 Unauthorized` with `{"user":null}`

---

## 15. How to Roll Back Safely

```bash
cd ~/repositories/busyplayers

# 1. Inspect recent commits
git log --oneline -n 5

# 2. Check out the previous known-good commit (or reset to it)
git checkout <previous-commit-hash>

# 3. Reinstall & rebuild
npm install
npm run build

# 4. Restart the app in Hostingial's Node.js App Manager
```
