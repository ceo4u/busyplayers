# Busy Players

Full-stack athletic recruiting platform built with **React**, **TypeScript**, **Tailwind CSS**, **Express**, and **Neon PostgreSQL**.

## Features
- **Hero Search & Discovery:** Search across **Players** (Career Level: Amateur, Club, Semi-Pro, Professional, International, Retired), **Academies**, and **Coaches** (Grade: Grassroots, Club / School, Regional / State, High Performance, International) across 46 sports and 60 US states/Canadian provinces.
- **Interactive Carousels & Directories:** Smooth horizontal Players, Academies, and Coaches carousels with detail modals, plus filterable directory and activity pages (`/app/athletes`, `/app/teams`, `/app/coaches`, `/app/commitments`, `/app/recruiting-needs`, `/app/portal-announcements`, `/app/job-openings`, `/app/events/map`).
- **Neon PostgreSQL Authentication (`/join`, `/signin`):** Real bcrypt password hashing, JWT HTTP-only cookie sessions, persistent `/api/auth/me` session hydration, role-based signup (`athlete`, `coach`, `academy`), and password reset flow backed by PostgreSQL tables (`users`, `password_resets`).

## Local Setup

1. Copy `.env.example` to `.env` and set your `DATABASE_URL` and `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start both the Express API server (`http://127.0.0.1:4000`) and Vite frontend (`http://localhost:5173`):
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
