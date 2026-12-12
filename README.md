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
  <img src="https://img.shields.io/badge/Backend-40_Tests-blue" alt="Backend test suite">
  <img src="https://img.shields.io/badge/Status-In_Development-orange" alt="Status">
</p>

---

## About the Project

StockRescue AI is an intelligent retail management platform
designed to help local businesses reduce inventory waste,
manage stock efficiently, and make informed business decisions.

The planned full platform combines inventory management, sales tracking,
expiry risk analysis, demand forecasting, smart discounts,
restocking recommendations, surplus stock matching, and
business analytics.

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
| Inventory Management | Product and batch-level stock tracking | Planned |
| Sales Tracking | Sales recording and automatic stock updates | Planned |
| Expiry Risk Prediction | Identify inventory at risk of expiry | Planned |
| Demand Forecasting | Predict upcoming product demand | Planned |
| Smart Discounts | Recommend expiry-aware discounts | Planned |
| Restocking Intelligence | Recommend appropriate reorder quantities | Planned |
| Surplus Marketplace | Connect retailers with surplus stock opportunities | Planned |
| Business Analytics | Understand actual business performance | Planned |
| Authentication | Real Supabase registration, login, email confirmation, logout and protected sessions | Implemented; live functionality confirmed |
| Retailer Onboarding | Database-backed store profile creation, retrieval and update API | Verified locally and live (developer confirmed) |
| Retailer Dashboard | Authenticated workspace displaying real retailer details | Verified locally and live (developer confirmed) |
| Public Website | Responsive Home and About pages | Implemented |
| System Status | Actual backend and database connectivity | Verified |

Inventory, sales, intelligence, marketplace and analytics remain planned. Module 2 is deployed and its live functional checks were confirmed by the developer.

## How It Works

The current and planned retailer workflow is (steps 1–2 are implemented locally; steps 3–8 are planned):

1. Create a retailer account.
2. Complete business profile setup.
3. Add products and inventory batches.
4. Record daily sales.
5. Receive AI-assisted inventory insights.
6. Apply suitable discounts or restocking decisions.
7. Discover surplus stock opportunities.
8. Monitor business performance.

## System Architecture

```mermaid
flowchart TD
    U[Retailer] --> F[Next.js Frontend]
    F --> B[FastAPI Backend]
    F --> A[Supabase Auth]
    B --> S[Retailer Service and planned business services]
    S --> I[AI Intelligence - Planned]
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

- Pandas
- NumPy
- Scikit-learn
- Statistical demand forecasting
- Explainable recommendation algorithms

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

The foundation revision is `1ae221edc41c`. The current head is
`c78f0ffcc79b`, creating the retailers table and access restrictions.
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

All retailer endpoints require a verified Supabase Bearer access token.
Other business endpoints are planned.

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
- Latest frontend: TypeScript, ESLint and production build passed; 12/12 static
  pages generated. Dashboard/onboarding/callback are dynamic routes.
- Manual retailer API checks: 10/10 passed, including real Supabase JWTs and two
  separate synthetic retailer profiles.
- Automated retailer test-record cleanup: zero leftover records, developer confirmed.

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
- CORS is not a substitute for authorization. Future stock operations must be atomic,
  reject expired stock and prevent overselling.

- An earlier database password exposure remains unresolved: password rotation
  was explicitly deferred. Use synthetic test data only until the password is
  rotated, local and hosted configuration is updated, and connectivity is retested.
- The privileged backend PostgreSQL account can bypass RLS; every business
  operation must scope authorization to the verified retailer and enforce ownership.
- Public API roles have no direct SELECT/INSERT/UPDATE/DELETE privileges on the
  retailers table; RLS is enabled. The same four privileges were verified as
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
| 2 | Authentication & Retailer Onboarding | Functionally complete; deployed and production checks confirmed by developer; security exception open |
| 3 | Inventory Management | Next; essential |
| 4 | Sales Management | Essential |
| 5 | AI Intelligence Engine | Essential lean implementation |
| 6 | Surplus Marketplace | Optional / scope-dependent |
| 7 | Dashboard & Analytics | Essential basic integration; advanced analytics optional |
| 8 | Testing, Security & Deployment | Essential |
| 9 | Documentation & Final Submission | Essential |

The original approximately 29.5-hour estimate is historical, not a fixed schedule.
Use the approved flexible priority-based Lean MVP approach: complete the next
valuable working feature, test it, and preserve submission time for deployment,
documentation, demo video, presentation, breaks and sleep. Do not enforce rigid
hour-by-hour deadlines. Defer optional functions rather than deliver dummy or
broken features.

## Project Documentation

- [Master Project Context](docs/PROJECT_CONTEXT.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [API Contracts](docs/API_CONTRACTS.md)
- [Development Progress](docs/PROGRESS.md)
- [Test Report](docs/TEST_REPORT.md)

## Current Development Status

As of 12 December 2026, Modules 0–2 are functionally complete. Module 2
authentication, retailer onboarding, protected dashboard and retailer APIs work
locally and on the deployed application, based on developer confirmation of
all nine live checks. The production build passed. The latest complete backend
regression had one intermittent database failure; its targeted retry passed.
Module 2 application code and documentation were pushed; final documentation
closure records these production results. The exact latest commit hash and
deployment logs were not independently supplied. Security exception remains open:
use synthetic data only until the exposed database password is rotated.

Next: Module 3 Inventory Management (in a new conversation).

## Live Demo

- Frontend: https://stockrescue-ai.vercel.app/
- Backend: https://stockrescue-ai-backend.onrender.com/
- System Status: https://stockrescue-ai.vercel.app/status
- API Docs: https://stockrescue-ai-backend.onrender.com/docs

Module 1 deployment was confirmed by the developer on 12 December 2026.
Module 2 production deployment and nine functional checks were subsequently confirmed by the developer on 12 December 2026. Final demo video remains pending.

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
