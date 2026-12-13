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
  <img src="https://img.shields.io/badge/Sales_Dashboard_Tests-14%2F14-blue" alt="Focused sales and dashboard tests">
  <img src="https://img.shields.io/badge/Status-In_Development-orange" alt="Status">
</p>

---

## About the Project

StockRescue AI is an AI-assisted retail inventory platform for local businesses, built for Rack It Up 2026 (Local Business & Commerce).

The Lean MVP combines authenticated retailer accounts, product/batch inventory and expiry tracking, actual single-product sales, explainable rule-based recommendations and a real-data dashboard. It helps retailers identify stock at risk, reduce avoidable waste and make informed stock decisions. There is no trained ML model, surplus marketplace or advanced analytics in this MVP.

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
| Authentication & onboarding | Supabase Auth, protected sessions and own retailer profile | Deployed, developer confirmed |
| Inventory | Products, batches, stock adjustments, safe archival and movement history | Deployed, developer confirmed |
| Expiry tracking | IST-based expired, near-expiry, safe and low-stock indicators | Deployed, developer confirmed |
| Sales | Actual single-product sale, automatic FEFO stock allocation, financial snapshots | Implemented, locally tested |
| Smart discounts | Discount suggestion for next eligible near-expiry batch, never below its batch cost | Implemented, locally tested |
| Restocking & demand | Reorder threshold and seven-day observed-sales baseline | Implemented, locally tested |
| Dashboard | Today and seven-day revenue/gross profit, stock metrics, actual trend and recent sales | Implemented, locally tested |
| Public website and status | Responsive Home/About and actual backend/database connectivity | Deployed |

Module 4 production deployment and smoke verification are pending. Recommendations are advisory and rule-based, not trained AI predictions.

## How It Works

1. Register and complete your own retailer profile.
2. Add products and receive batches with quantities, costs and optional expiry dates.
3. Monitor expiry/stock indicators and movement history.
4. Record a single-product sale. Eligible stock is deducted earliest-expiry-first in one transaction.
5. Review actual revenue, gross profit, expiry alerts, discounts and restock suggestions.

## System Architecture

```mermaid
flowchart TD
    U[Retailer] --> F[Next.js Frontend]
    F --> B[FastAPI Backend]
    F --> A[Supabase Auth]
    B --> S[Retailer, Inventory and Sales Services]
    S --> I[Rule-based Dashboard and Recommendations]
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

### AI and Intelligence — Implemented

- Expiry-aware discounts: 30% for 0–1 days, 20% for 2–3 days, 10% for 4–7 days; price floored at cost, skipped when no positive cost-protected discount exists.
- Seven-day demand baseline: last seven calendar days including today, with zero-sale days included; no trained ML.
- Restock suggestions based on available stock, reorder level and recent observed sales. Advice, not an automatic order.

### Deployment

| Component | Provider | Status |
|---|---|---|
| Frontend | Vercel | Module 3 deployed (developer confirmed); Module 4 pending |
| Backend | Render | Module 3 deployed (developer confirmed); Module 4 pending |
| Database | Supabase | Connected |
| Version Control | GitHub | Module 3 commit 78ee573; Module 4 pending |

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
Inventory revision: `e1be387f738d`. Current head: `f4a8c2d19b70`, adding sales with historical financial snapshots. Both business migrations enable RLS and revoke direct API-role access.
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
| /dashboard/sales | Protected sales recording and latest 100 sales |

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

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/sales | 201, record single-product sale with FEFO deduction |
| GET | /api/v1/sales | 200, own sales history, limit and offset |
| GET | /api/v1/dashboard/summary | 200, actual dashboard metrics, alerts, forecast and recommendations |

All business endpoints require a verified Supabase Bearer token and enforce retailer ownership.

## Testing

From the backend directory with the virtual environment activated:

```powershell
python -m pytest -q
python -m pytest tests/test_dashboard.py tests/test_sales.py -q
python -m alembic current
python -m alembic check
```

A valid migrated test database is needed for the existing real PostgreSQL integration suites. The new sales/dashboard service tests use isolated in-memory SQLite and synthetic stock. Use synthetic data only.

- Module 3 closure: commit 78ee573 on main, synchronized with origin/main at Module 4 entry; developer confirmed deployed inventory endpoints, archived history, product and batch creation, persisted data, protected route and unauthenticated API rejection.
- Module 4 sales migration: e1be387f738d → f4a8c2d19b70 (head); current and heads match, Alembic check reported no new upgrade operations. Sales table RLS enabled; SELECT, INSERT, UPDATE and DELETE all denied for anon, authenticated and service_role (read-only SQL verification).
- Sales tests: 8 passed in 1.02 s. Full backend regression after sales: 52 passed, 1 existing Starlette TestClient deprecation warning, 135.66 s.
- After adding dashboard: combined focused sales/dashboard tests 14 passed in 1.21 s (includes the same 8 sales tests and 6 new dashboard tests). No fresh full suite has been run after the dashboard additions.
- OpenAPI registration verified locally: /api/v1/sales and /api/v1/dashboard/summary.
- Frontend TypeScript and Next.js 16.5.1 production build passed (14/14 static-generation tasks; /dashboard/sales is dynamic). Initial ESLint failed on one unescaped apostrophe in the dashboard heading; text-only fix applied and npm run lint passed with no errors or warnings.
- Developer screenshots and logs confirm local dashboard, actual sale recording, Test Curd available stock 4 → 3, revenue ₹10, cost ₹12, gross profit −₹2, expiry alerts, restock suggestion of 3 units, and item price update to ₹20 yielding a 30% suggested discount (₹14; batch cost ₹12).
- Local server actions and dashboard/inventory/sales routes returned HTTP 200. No independent full concurrent PostgreSQL stress test, comprehensive security audit, or Module 4 production smoke verification is claimed.

Frontend commands:

```powershell
npx tsc --noEmit
npm run lint
npm run build
```

See [Test Report](docs/TEST_REPORT.md) for historical tests, actual evidence and remaining checks.

## Security Principles

- Private environment files are excluded from Git; review staged files before pushing.
- Supabase publishable frontend key only; never expose private credentials.
- Backend JWT verification, ownership checks and validation protect retailer APIs.
- CORS is not a substitute for authorization. Inventory and sales stock operations are atomic; sales reject insufficient eligible stock and never deduct expired batches.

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
- Production Module 2 authentication, email delivery, retailer access and logout passed the developer-confirmed live checklist (9/9); Module 3 production inventory checks also passed. Sales table RLS is enabled; direct SELECT, INSERT, UPDATE and DELETE verified denied for anon, authenticated and service_role. Functional evidence is not a security audit.

## Development Roadmap

| Module | Description | Status / priority |
|---|---|---|
| 0 | Project Planning | Completed |
| 1 | Project Foundation | Deployed; documented security exception open |
| 2 | Authentication & Retailer Onboarding | Deployed; 9/9 live checks developer-confirmed |
| 3 | Inventory Management & Expiry Tracking | Deployed and production-verified by developer |
| 4 | Basic Sales, Smart Recommendations & Dashboard | Implemented; local functional checks, lint and sales RLS/grants passed; deployment pending |
| 5 | Final Testing, Deployment, PPT, Demo Video & Submission | Pending; essential |

Approved six-module Lean MVP. Surplus marketplace, advanced analytics and trained ML are outside this MVP.
Deadline: December 13, 2026, 6 PM IST. Prioritize working deployment and submission over feature count.

## Project Documentation

- [Master Project Context](docs/PROJECT_CONTEXT.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [API Contracts](docs/API_CONTRACTS.md)
- [Development Progress](docs/PROGRESS.md)
- [Test Report](docs/TEST_REPORT.md)

## Current Development Status

As of December 13, 2026: Modules 0–3 complete, Module 3 deployed and verified by the developer (commit 78ee573). Module 4 backend, schema and frontend implemented and locally functionally tested; Git commit/push and production checks pending. Current database revision: f4a8c2d19b70.

Next: verify the final working tree, push Module 4, smoke-test production, then complete final testing, official presentation, demo video and submission in Module 5. Do not use real retailer data while the database-password exception is open.

## Live Demo

- Frontend: https://stockrescue-ai.vercel.app/
- Backend: https://stockrescue-ai-backend.onrender.com/
- System Status: https://stockrescue-ai.vercel.app/status
- API Docs: https://stockrescue-ai-backend.onrender.com/docs

Module 1–3 deployment and functional checks were confirmed by the developer. The links above are the existing hosted services; Module 4 live verification, final demo video and slide deck remain pending.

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
