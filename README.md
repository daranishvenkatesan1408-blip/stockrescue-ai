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
  <img src="https://img.shields.io/badge/Foundation_Tests-10_Passed-success" alt="Tests">
  <img src="https://img.shields.io/badge/Status-In_Development-orange" alt="Status">
</p>

---

## About the Project

StockRescue AI is an intelligent retail management platform
designed to help local businesses reduce inventory waste,
manage stock efficiently, and make informed business decisions.

The platform combines inventory management, sales tracking,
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
| Authentication | Secure retailer accounts and data isolation | Planned |
| Public Website | Responsive Home and About pages | Implemented |
| System Status | Actual backend and database connectivity | Verified |

Business features will be implemented progressively.

## How It Works

The planned retailer workflow is:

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
    F --> A[Supabase Auth - Planned]
    B --> S[Business Services - Planned]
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
- Supabase Auth — planned
- JWT-based authorization — planned

### AI and Intelligence — Planned

- Pandas
- NumPy
- Scikit-learn
- Statistical demand forecasting
- Explainable recommendation algorithms

### Deployment

| Component | Provider | Status |
|---|---|---|
| Frontend | Vercel | Pending |
| Backend | Render | Pending |
| Database | Supabase | Connected |
| Version Control | GitHub | Publication pending |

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

After the public repository is available, clone it using
the URL provided by GitHub.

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

The current foundation migration initializes migration
tracking. Business tables will be added in future modules.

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

Authentication and business dashboard routes will be
added in subsequent modules.

## Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /health | Backend health |
| GET | /health/db | Database connectivity |
| GET | /docs | Swagger documentation |
| GET | /redoc | ReDoc documentation |
| GET | /openapi.json | OpenAPI schema |

Future business endpoints will use the /api/v1 prefix.

## Testing

### Backend Tests

From the backend directory with the virtual
environment activated:

```powershell
python -m pytest tests/ -v
```

A valid database connection is required for the
database integration test.

Latest verified result:

- 10 tests passed.
- 0 tests failed.
- 1 non-blocking dependency deprecation warning.

### Frontend Checks

From the frontend directory:

```powershell
npx eslint .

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

- Private environment files are excluded from Git.
- Database credentials remain server-side.
- Frontend uses public configuration only.
- CORS restricts permitted browser origins.
- Database errors do not expose internal exception details.
- JWT verification will protect business endpoints.
- Retailer-specific authorization will isolate business data.
- Critical inventory operations will use database transactions.
- Expired inventory sales and overselling will be prevented.

Authentication and business-level security are planned
and are not yet implemented in the foundation.

## Development Roadmap

| Module | Description | Status |
|---|---|---|
| 0 | Project Planning | Completed |
| 1 | Project Foundation | In Progress |
| 2 | Authentication & Retailer Management | Pending |
| 3 | Inventory Management | Pending |
| 4 | Sales Management | Pending |
| 5 | AI Intelligence Engine | Pending |
| 6 | Surplus Marketplace | Pending |
| 7 | Dashboard & Analytics | Pending |
| 8 | Testing, Security & Deployment | Pending |
| 9 | Documentation & Final Submission | Pending |

## Project Documentation

- [Master Project Context](docs/PROJECT_CONTEXT.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [API Contracts](docs/API_CONTRACTS.md)
- [Development Progress](docs/PROGRESS.md)
- [Test Report](docs/TEST_REPORT.md)

## Current Development Status

The local project foundation is operational.

Verified:

- Responsive public website.
- Custom branding and design system.
- FastAPI backend.
- Actual Supabase PostgreSQL connectivity.
- SQLAlchemy database sessions.
- Alembic baseline migration.
- Backend health endpoints.
- Frontend-backend-database integration.
- Offline detection and recovery.
- Ten passing backend tests.
- Successful frontend production build.

Pending:

- Public repository publication.
- Public frontend and backend deployment.
- Authentication and retailer management.
- Inventory and sales functionality.
- Intelligence and recommendation services.
- Surplus marketplace.
- Business analytics.
- Final security and production verification.

## Live Demo

Public application URL: Pending deployment.

Public backend URL: Pending deployment.

Demo video: Pending final submission.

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
## Module 1 - Live Deployment Update

- Frontend: https://stockrescue-ai.vercel.app/
- Backend: https://stockrescue-ai-backend.onrender.com/
- System Status: https://stockrescue-ai.vercel.app/status
- API Docs: https://stockrescue-ai-backend.onrender.com/docs
- Foundation deployed and production tests confirmed on 12 December 2026.
