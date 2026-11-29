# Wellness Tech — Next.js Facility Atelier & Investor Data Room

Next.js App Router rebuild of the Wellness Tech facility showcase (Flagship, JOA, KIAN Privé) plus gated investor/admin portals.

## Design

**Clinical Atelier Wall** — photography-led website with Literata + Sora, ocean ink grounds, stone reading fields, and brass filament accents. See `DESIGN.md`.

## Local Docker

```bash
cp .env.docker.example .env.docker
docker compose --env-file .env.docker up --build
```

Open **http://localhost:3080**

| Role | Credentials |
| --- | --- |
| Investor | `investor@local.test` / `InvestorLocal1!` |
| Admin (`/investors/log`) | `AdminLocal1!` |

## Local Next.js (against Docker API)

```bash
npm install
# point SUPABASE_* at http://localhost:54321 with keys from .env.docker
npm run dev
```

## Routes

| Path | Surface |
| --- | --- |
| `/` | Flagship atelier + floor explorer |
| `/joa` | JOA satellite |
| `/kian` | KIAN Privé suite |
| `/investors` | Investor Data Room |
| `/investors/log` | Admin dashboard |
