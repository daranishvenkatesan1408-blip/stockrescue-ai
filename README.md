# StockRescue AI

<p align="center">
  <img src="frontend/public/logo.svg" width="100" alt="StockRescue AI Logo">
</p>

<h3 align="center">Rescue stock. Grow smarter.</h3>

<p align="center">
  An AI-assisted inventory intelligence platform for local retailers.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-Frontend-black" alt="Next.js">
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688" alt="FastAPI">
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Supabase-Cloud-3ECF8E" alt="Supabase">
  <img src="https://img.shields.io/badge/TypeScript-Language-3178C6" alt="TypeScript">
  <img src="https://img.shields.io/badge/Python-3.11-3776AB" alt="Python">
  <img src="https://img.shields.io/badge/Inventory_Tests-4%2F4-blue" alt="Focused inventory tests">
  <img src="https://img.shields.io/badge/Status-In_Development-orange" alt="Status">
</p>

---

## About the Project

StockRescue AI is an intelligent retail management platform
designed to help local businesses reduce inventory waste,
manage stock efficiently, and make informed business decisions.

The lean MVP combines implemented product/batch inventory and expiry tracking
with planned basic sales, explainable smart recommendations and a real-data
dashboard. Advanced forecasting and restocking are optional; the surplus
marketplace and advanced analytics are outside the hackathon scope.

StockRescue AI is being developed for Rack It Up 2026
under the Local Business & Commerce theme.

## Problem Statement

Local retailers frequently experience:

- Products expiring before they can be sold.
- Excess inventory and unnecessary financial losses.
- Unexpected stock shortages.
- Unpredictable customer demand.
- Manual inventory and sales management.
- Ineffective discount and restocking decisions.
- Limited opportunities to redistribute surplus stock.

These challenges reduce profitability and contribute
to avoidable product waste.

## Our Solution

StockRescue AI aims to transform everyday inventory
and sales data into actionable business intelligence.

Instead of reacting after inventory problems occur,
retailers can identify potential risks and make
informed decisions earlier.

## Core Features

| Feature | Description | Status |
|---|---|---|
| Inventory management | Product creation, editing, search, archival and batch tracking | Locally implemented and verified |
| Expiry tracking | Batch expiry countdown, expired/near-expiry/safe stock, low-stock alerts | Locally implemented and verified |
| Stock movements | Atomic receipts and adjustments, non-negative stock, history | Locally implemented and verified |
| Authentication | Real Supabase registration, login, email confirmation, logout and protected sessions | Implemented and deployed (developer confirmed) |
| Retailer onboarding | Database-backed own-profile creation/read/update APIs | Implemented and deployed (developer confirmed) |
| Retailer dashboard | Own profile and inventory navigation | Implemented locally; profile deployed in Module 2 |
| Public website and status | Responsive Home/About and actual backend/database connectivity | Implemented and deployed |
| Basic sales, smart recommendations, dashboard KPIs | Sales-linked inventory and explainable actionable insights | Planned for Module 4 |
| Advanced forecasting/restocking | Optional, only if time allows | Not implemented |

Inventory is locally verified; Module 3 production deployment is pending.
Expiry badges use deterministic date rules, not a trained AI model.

## How It Works

1. Register and complete your own retailer profile.
2. Add products and receive batches with quantities and optional expiry dates.
3. Monitor stock and expiry indicators, record adjustments and view history.
4. Record sales and view smart recommendations (planned Module 4).
5. Review real-data dashboard KPIs (planned Module 4).

## System Architecture

```mermaid
flowchart TD
    U[Retailer] --> F[Next.js Frontend]
    F --> B[FastAPI Backend]
    F --> A[Supabase Auth]
    B --> S[Retailer and Inventory Services]
    S -.-> I[Smart Recommendations - Planned]
    B --> O[SQLAlchemy ORM]
    S --> O
    O --> D[Supabase PostgreSQL]
    M[Alembic Migrations] --> D
```

The application follows a modular monolith architecture
with independently hosted frontend, backend, and database.

## Technology Stack

### Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Motion
- Recharts
- React Hook Form
- Zod
- TanStack Query
- Sonner

### Backend

- Python 3.11
- FastAPI
- Uvicorn
- SQLAlchemy
- Alembic
- Pydantic
- Psycopg
- PyJWT
- Pytest

### Database and Authentication

- Supabase PostgreSQL
- Supabase Auth with @supabase/supabase-js 2.120.0 and @supabase/ssr 0.12.7
- ES256 JWT verification using Supabase JWKS; backend retailer authorization

### AI and Intelligence — Planned

- Explainable rule-based recommendations (planned Module 4).
- Statistical forecasting or advanced methods only if time permits; no model is implemented yet.

### Deployment

| Component | Provider | Status |
|---|---|---|
| Frontend | Vercel | Module 2 deployed (developer confirmed) |
| Backend | Render | Module 2 deployed (developer confirmed) |
| Database | Supabase | Connected |
| Version Control | GitHub | Module 2 pushed (developer confirmed) |

## User Interface

StockRescue AI uses a custom Soft Aurora Glass design system.

Design highlights:

- Premium aurora mesh gradient backgrounds.
- Lavender, sky blue, and peach color palette.
- Frosted glass components.
- Royal indigo accents.
- Plus Jakarta Sans typography.
- Custom SVG branding.
- Short entrance logo animation.
- Responsive navigation.
- Accessible interaction states.
- Reduced-motion support.

## Project Structure

```text
stockrescue-ai/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── intelligence/
│   │   └── main.py
│   ├── alembic/
│   ├── scripts/
│   ├── tests/
│   ├── .env.example
│   ├── alembic.ini
│   └── requirements.txt
├── docs/
│   ├── PROJECT_CONTEXT.md
│   ├── ARCHITECTURE.md
│   ├── API_CONTRACTS.md
│   ├── PROGRESS.md
│   └── TEST_REPORT.md
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Python 3.11
- Git
- Supabase account
- PostgreSQL database connection
- Visual Studio Code (recommended)

### 1. Clone the Repository

Clone the existing public repository using its GitHub URL.

Open the cloned stockrescue-ai directory in Visual Studio Code.

### 2. Backend Setup

From the repository root:

```powershell
cd backend

py -3.11 -m venv .venv

.\.venv\Scripts\Activate.ps1

python -m pip install --upgrade pip

python -m pip install -r requirements.txt
```

### 3. Backend Environment Configuration

Create the local environment file:

```powershell
Copy-Item .env.example .env
```

Configure backend/.env:

```dotenv
APP_ENV=development
DATABASE_URL=YOUR_POSTGRESQL_CONNECTION_URL
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_JWKS_URL=YOUR_SUPABASE_JWKS_URL
SUPABASE_JWT_AUDIENCE=authenticated
ALLOWED_ORIGINS=["http://localhost:3000","http://127.0.0.1:3000"]
```

Use a valid Supabase PostgreSQL connection string with
the SQLAlchemy postgresql+psycopg driver.

Enable SSL using sslmode=require.

Never commit actual database credentials.

### 4. Verify Database Connectivity

```powershell
python -m scripts.test_db_connection
```

### 5. Apply Database Migrations

```powershell
python -m alembic upgrade head

python -m alembic current
```

The foundation revision is `1ae221edc41c`. Retailer migration: `c78f0ffcc79b`.
Current head: `e1be387f738d`, creating products, inventory_batches and stock_movements
with constraints, indexes, RLS and revoked direct API-role access.
Review migrations before applying them to an existing database.

### 6. Start the Backend

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

http://127.0.0.1:8000

Swagger API documentation:

http://127.0.0.1:8000/docs

### 7. Frontend Setup

Open a separate terminal from the repository root:

```powershell
cd frontend

npm ci

Copy-Item .env.example .env.local
```

Configure frontend/.env.local:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Only public configuration belongs in frontend
environment variables.

Never use a Supabase secret key or service-role key
in the frontend.

### 8. Start the Frontend

```powershell
npm run dev
```

Open:

http://localhost:3000

## Available Application Routes

| Route | Description |
|---|---|
| / | Public landing page |
| /about | Project explanation and FAQs |
| /status | Live system connectivity |
| /login | Email/password login |
| /signup | Email/password registration |
| /auth/callback | PKCE verification code exchange |
| /auth/verification-error | Verification failure and navigation |
| /onboarding | Protected retailer setup |
| /dashboard | Protected retailer workspace |
| /dashboard/inventory | Protected inventory management |

Authenticated users with no retailer profile are redirected to onboarding;
existing retailers go to the dashboard. Guests are redirected to login.

## Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /health | Backend health |
| GET | /health/db | Database connectivity |
| GET | /docs | Swagger documentation |
| GET | /redoc | ReDoc documentation |
| GET | /openapi.json | OpenAPI schema |

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/retailers | Create own retailer profile |
| GET | /api/v1/retailers/me | Read own profile |
| PATCH | /api/v1/retailers/me | Update own profile |

| Method | Endpoint | Success / purpose |
|---|---|---|
| GET | /api/v1/products | 200, list owned products; optional search and include_archived |
| POST | /api/v1/products | 201, create product |
| GET | /api/v1/products/{id} | 200, product and stock summary |
| PATCH | /api/v1/products/{id} | 200, update active product |
| DELETE | /api/v1/products/{id} | 200, archive zero-stock product |
| GET | /api/v1/products/{id}/batches | 200, list owned batches |
| POST | /api/v1/products/{id}/batches | 201, receive batch |
| PATCH | /api/v1/batches/{id} | 200, edit batch metadata |
| POST | /api/v1/batches/{id}/adjustments | 200, adjust stock and record movement |
| GET | /api/v1/batches/{id}/movements | 200, movement history |

All retailer and inventory endpoints require a verified Supabase Bearer access token.
Sales and recommendation endpoints are not implemented yet.

## Testing

### Backend Tests

From the backend directory with the virtual
environment activated:

```powershell
python -m pytest -q
```

A valid PostgreSQL connection and the current migrations are required for the real database integration tests. Use a test environment and synthetic data. Retailer tests use savepoints and roll back an outer transaction.

- Earlier complete backend run: 40 passed, 0 failed, 1 warning in 62.76 seconds.
- Latest complete backend run: 39 passed, 1 failed, 1 warning in 7752.16 seconds.
- Failure: `test_null_update_rejected` received HTTP 503 during profile creation,
  before the null-validation assertion; underlying database cause not confirmed.
- Targeted retry of the failed test: 1 passed, 1 warning in 10.44 seconds.
- Module 2 frontend build passed (historical); latest Module 3 results below.
- Manual retailer API checks: 10/10 passed, including real Supabase JWTs and two
  separate synthetic retailer profiles.
- Automated retailer test-record cleanup: zero leftover records, developer confirmed.

- Database: upgraded from c78f0ffcc79b to e1be387f738d (head); Alembic
  check reported no new upgrade operations. All three new tables verified with
  RLS enabled, no tested privileges for anon/authenticated/service_role, and
  backend SELECT/INSERT/UPDATE privileges.
- Python compilation succeeded. Focused inventory integration suite: 4 passed,
  1 existing Starlette TestClient deprecation warning, 73.52 seconds.
- TypeScript, ESLint and Next.js 16.5.1 production build passed. 13/13 static
  pages generated by the build worker; /dashboard/inventory is dynamic.
- Local UI evidence: real product creation, batch receipt, 3-day expiry
  countdown, low-stock indicator, product price edit (₹35), batch cost edit
  (₹22), -4 stock adjustment with receipt/adjustment history, and disappearance
  from the Active products filter after archival. Explicit archived-filter
  readback and production smoke checks remain to be recorded.
- No fresh full backend regression was run in Module 3; historical Module 2
  latest full suite remains 39/40 with its failed test passing on retry.

Run the focused inventory tests from backend:

```powershell
python -m pytest tests/test_inventory.py -v --tb=short
```

### Frontend Checks

From the frontend directory:

```powershell
npm run lint

npx tsc --noEmit

npm run build
```

Latest verified result:

- ESLint passed.
- TypeScript passed.
- Production build passed.
- Static page generation passed.

### Integration Testing

Open:

http://localhost:3000/status

Verify:

- Backend API is Online.
- Cloud Database is Connected.
- Refresh updates the current status.
- Stopping the backend displays an unavailable state.
- Restarting the backend restores connectivity.

Database availability is checked through the backend.

## Security Principles

- Private environment files are excluded from Git; review staged files before pushing.
- Supabase publishable frontend key only; never expose private credentials.
- Backend JWT verification, ownership checks and validation protect retailer APIs.
- CORS is not a substitute for authorization. Inventory stock operations are atomic; future sales must reject expired stock and prevent overselling.

- An earlier database password exposure remains unresolved: password rotation
  was explicitly deferred. Use synthetic test data only until the password is
  rotated, local and hosted configuration is updated, and connectivity is retested.
- The privileged backend PostgreSQL account can bypass RLS; every business
  operation must scope authorization to the verified retailer and enforce ownership.
- Public API roles have no direct SELECT/INSERT/UPDATE/DELETE privileges on the
  retailers and inventory tables; RLS is enabled. The same four privileges were verified as
  denied for the alembic_version table for anon, authenticated and service_role;
  migration metadata RLS is not enabled.
- Local JWT validation cannot immediately detect revoked sessions before token
  expiration. Do not describe the application as fully security-audited.
- Production Module 2 authentication, email delivery, retailer access and logout
  passed the developer-confirmed live checklist (9/9). This is functional evidence, not a security audit.

## Development Roadmap

| Module | Description | Status / priority |
|---|---|---|
| 0 | Project Planning | Completed |
| 1 | Project Foundation | Deployed and approved with documented security exception |
| 2 | Authentication & Retailer Onboarding | Deployed; 9/9 live checks developer-confirmed |
| 3 | Inventory Management & Expiry Tracking | Local implementation and focused tests verified; deployment verification pending |
| 4 | Basic Sales, Smart Recommendations & Dashboard | Next; core MVP |
| 5 | Final Testing, Deployment, PPT, Demo Video & Submission | Essential |

This approved six-module Lean MVP supersedes the former ten-module plan.
Surplus marketplace and advanced analytics are removed. Advanced forecasting
and restocking are optional only after core functionality and submission needs
are secured. Use 3–5 major steps per development module, related files together,
focused tests, and flexible priority-based work. Allow time for breaks, sleep,
deployment, presentation and demo; deadline December 13, 2026, 6 PM IST.
No dummy features or unrealistic completion guarantees.

## Project Documentation

- [Master Project Context](docs/PROJECT_CONTEXT.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [API Contracts](docs/API_CONTRACTS.md)
- [Development Progress](docs/PROGRESS.md)
- [Test Report](docs/TEST_REPORT.md)

## Current Development Status

As of December 12, 2026, Modules 0–2 are complete and deployed.
Module 3 local inventory implementation, migration, focused backend tests and
frontend production build are verified; production deployment and smoke tests
are pending. At Module 3 entry main and origin/main matched e40e870; the previous
feature commit was 3db2a3a. Latest schema head is e1be387f738d.

Next: finish Module 3 deployment and recorded acceptance, then start Module 4
in a separate conversation. Do not use real retailer data until the documented
database-password rotation exception is resolved.

## Live Demo

- Frontend: https://stockrescue-ai.vercel.app/
- Backend: https://stockrescue-ai-backend.onrender.com/
- System Status: https://stockrescue-ai.vercel.app/status
- API Docs: https://stockrescue-ai-backend.onrender.com/docs

Module 1 deployment was confirmed by the developer on 12 December 2026.
Module 2 production deployment and nine functional checks were subsequently confirmed by the developer on 12 December 2026. Module 3 production checks, final demo video and slide deck remain pending.

## Hackathon

- Event: Rack It Up 2026
- Theme: Local Business & Commerce
- Project: StockRescue AI

## Developer

Daranish V

## Vision

Help local retailers move from reactive inventory
management to proactive, data-driven decision-making.

Reduce avoidable waste, improve inventory efficiency,
and support more sustainable local businesses.

---

<p align="center">
  <strong>StockRescue AI</strong><br>
  Rescue stock. Grow smarter.
</p>
