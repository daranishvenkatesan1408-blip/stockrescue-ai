# StockRescue AI — System Architecture

## 1. Architecture Overview

StockRescue AI follows a modular monolith architecture.

The frontend, backend, and cloud database are independently
hosted, while backend business modules share a single
FastAPI application.

```mermaid
flowchart TD
    A[Retailer Browser] --> B[Next.js Frontend]
    B --> C[FastAPI REST API]
    B --> D[Supabase Auth]
    D -. JWT .-> B
    C --> E[Retailer Service and planned business services]
    E --> F[AI Intelligence Engine - Planned]
    C --> G[SQLAlchemy ORM]
    E --> G
    G --> H[Supabase PostgreSQL]
    I[Alembic Migrations] --> H
```

## 2. Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js 16.5.1 | Web application framework |
| React 19.3.1 | Component-based UI |
| TypeScript 5.9.3 | Type-safe development |
| Tailwind CSS 4.3.3 | Styling |
| shadcn/ui | Reusable UI components |
| Lucide React | Icons |
| Motion | Animations |
| Recharts | Analytics charts |
| React Hook Form | Form management |
| Zod | Input validation |
| TanStack Query | Server state management |
| Sonner | Notifications |
| @supabase/supabase-js 2.120.0 | Authentication |
| @supabase/ssr 0.12.7 | Cookie-based server/browser sessions |

Some installed libraries will be integrated in later modules.

### Backend

| Technology | Version |
|---|---|
| Python | 3.11.9 |
| FastAPI | 0.167.0 |
| Uvicorn | 0.56.0 |
| SQLAlchemy | 2.1.10 |
| Alembic | 1.20.1 |
| Psycopg | 3.3.10 |
| Pydantic | 2.14.4 |
| Pydantic Settings | 2.16.4 |
| PyJWT | 2.15.1 |
| cryptography | 51.0.1 |
| Pytest | 9.2.0 |

Exact dependency versions are maintained in requirements.txt
and package-lock.json.

### Database

- Provider: Supabase
- Database: PostgreSQL 17.12
- Region: Sydney, ap-southeast-2
- Connection method: Session pooler
- Connection port: 5432
- SQLAlchemy driver: postgresql+psycopg
- SSL mode: require
- Migration management: Alembic

### Intelligence Layer — Planned

- Pandas
- NumPy
- Scikit-learn
- Statistical forecasting
- Explainable recommendation rules

Intelligence dependencies will be installed in Module 5.

## 3. Repository Structure

Key tracked files (simplified, package initialization and generated files omitted):

```text
stockrescue-ai/
├── README.md
├── .gitignore
├── frontend/
│   ├── public/logo.svg
│   ├── next.config.ts
│   ├── package.json
│   ├── package-lock.json
│   ├── .env.example
│   └── src/
│       ├── proxy.ts
│       ├── app/
│       │   ├── page.tsx
│       │   ├── about/page.tsx
│       │   ├── status/page.tsx
│       │   ├── login/page.tsx
│       │   ├── signup/page.tsx
│       │   ├── auth/callback/route.ts
│       │   ├── auth/verification-error/page.tsx
│       │   ├── onboarding/page.tsx
│       │   ├── dashboard/page.tsx
│       │   ├── layout.tsx
│       │   ├── globals.css
│       │   └── icon.svg
│       ├── components/
│       │   ├── auth/
│       │   │   ├── auth-layout.tsx
│       │   │   ├── login-form.tsx
│       │   │   ├── signup-form.tsx
│       │   │   └── logout-button.tsx
│       │   ├── retailer/onboarding-form.tsx
│       │   ├── brand/brand-logo.tsx
│       │   ├── layout/public-navbar.tsx
│       │   ├── layout/public-footer.tsx
│       │   ├── layout/entrance-animation.tsx
│       │   ├── system/system-status.tsx
│       │   └── ui/button.tsx
│       └── lib/
│           ├── api.ts
│           ├── utils.ts
│           ├── retailer.ts
│           └── supabase/
│               ├── client.ts
│               ├── server.ts
│               ├── proxy.ts
│               └── auth.ts
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/dependencies.py
│   │   ├── api/v1/retailers.py
│   │   ├── core/config.py
│   │   ├── core/security.py
│   │   ├── core/exceptions.py
│   │   ├── db/base.py
│   │   ├── db/session.py
│   │   ├── models/retailer.py
│   │   ├── schemas/retailer.py
│   │   └── services/retailer.py
│   ├── alembic/env.py
│   ├── alembic/versions/
│   │   ├── 1ae221edc41c_initialize_database_foundation.py
│   │   └── c78f0ffcc79b_create_retailers_table.py
│   ├── scripts/test_db_connection.py
│   ├── tests/test_health.py
│   ├── tests/test_authentication.py
│   ├── tests/test_retailers.py
│   ├── alembic.ini
│   ├── .env.example
│   └── requirements.txt
└── docs/
    ├── PROJECT_CONTEXT.md
    ├── ARCHITECTURE.md
    ├── API_CONTRACTS.md
    ├── PROGRESS.md
    └── TEST_REPORT.md
```

Private backend/.env and frontend/.env.local are local only and must not be committed.

## 4. Frontend Architecture

### Presentation Layer

- Next.js App Router.
- Server components where appropriate.
- Client components for interactive functionality.
- Responsive Soft Aurora Glass design system.
- Reusable UI and branding components.
- Accessible loading and error states.

### Implemented Routes

| Route | Purpose |
|---|---|
| / | Public landing page |
| /about | Platform explanation and FAQs |
| /status | Live service connectivity |
| /login | Email/password sign in |
| /signup | Email/password registration |
| /auth/callback | PKCE session exchange |
| /auth/verification-error | Failed verification recovery navigation |
| /onboarding | Protected retailer setup |
| /dashboard | Protected real business profile |

### Planned Routes

- /inventory
- /sales
- /insights
- /surplus
- /analytics
- /help
- /settings

Planned routes must not be presented as working features
until implemented.

### API Communication

The reusable API client is located at:

frontend/src/lib/api.ts

Responsibilities:

- Centralized backend base URL.
- JSON request and response handling.
- TypeScript response interfaces.
- HTTP error handling.
- Default 90-second request timeout (increased for Render cold starts in Module 1).
- Fresh requests without caching.
- Reusable health endpoint functions.

frontend/src/lib/retailer.ts adds typed requests for the three retailer endpoints with Authorization: Bearer ACCESS_TOKEN. Runtime response schema validation is still pending.

### Design System

- Soft Lavender: #C4B5FD
- Sky Blue: #BFDBFE
- Soft Peach: #FED7D7
- Royal Indigo: #4F46E5
- Pearl Lavender: #F5F3FF
- Midnight Indigo: #1E1B4B

Global styling is maintained in src/app/globals.css.

Entrance animation uses sessionStorage to avoid repetition
during navigation and respects reduced-motion preferences.

## 5. Backend Architecture

### API Layer

Responsible for:

- HTTP request handling.
- Request validation.
- Authentication dependencies.
- Response formatting.
- HTTP status codes.

Business endpoints use the configurable /api/v1 prefix. The retailer router is registered in app/main.py. app/core/exceptions.py normalizes HTTP and validation exceptions.

### Service Layer

Responsible for:

- Retailer profile create/read/update, unique-user enforcement, and rollback on SQLAlchemy errors (implemented).
- Business rules.
- Inventory management (planned).
- Sales transactions.
- Stock movement operations.
- Surplus marketplace operations.
- Analytics calculations.

### Intelligence Layer

Responsible for:

- Demand forecasting.
- Expiry risk analysis.
- Discount recommendations.
- Restocking recommendations.
- Surplus matching scores.

### Database Layer

Responsible for:

- SQLAlchemy models.
- Database connections.
- Session management.
- Transaction handling.
- Schema migrations.

### Configuration Layer

File:

backend/app/core/config.py

Uses Pydantic Settings to load environment configuration.

Private credentials are not hardcoded in application files.

## 6. Database Connection Management

Database session file:

backend/app/db/session.py

Configuration:

- pool_pre_ping: True
- pool_size: 5
- max_overflow: 5
- pool_recycle: 300 seconds
- pool_timeout: 30 seconds
- connect_timeout: 10 seconds
- autoflush: False
- expire_on_commit: False
- SQL logging: Disabled

The get_db dependency provides a database session and
ensures rollback on exceptions and session cleanup.

Business services must explicitly manage transaction commits.

Pool capacity must be reviewed before scaling the backend.

## 7. Database Schema — Retailers implemented; other tables planned

Only retailers has been created in Module 2. The remaining schema definitions below preserve the approved future design and are not implemented yet.

### 7.1 retailers — implemented

| Column | Type / constraint |
|---|---|
| id | UUID primary key, generated by SQLAlchemy |
| user_id | UUID unique NOT NULL |
| owner_name | VARCHAR(100) NOT NULL |
| store_name | VARCHAR(150) NOT NULL |
| email | VARCHAR(254) NOT NULL |
| phone | VARCHAR(10) NOT NULL, check ^[6-9][0-9]{9}$ |
| city | VARCHAR(100) NOT NULL |
| pincode | VARCHAR(6) NOT NULL, check ^[1-9][0-9]{5}$ |
| created_at | TIMESTAMPTZ NOT NULL, default now() |

Purpose: Store one retailer profile per verified Supabase user. user_id is
a logical reference to the auth account, not a cross-schema foreign key.
SQLAlchemy model: backend/app/models/retailer.py.
RLS enabled; no public policies; privileges revoked from PUBLIC, anon,
authenticated and service_role. The privileged backend still enforces
ownership explicitly. Migration: c78f0ffcc79b.

### 7.2 products

- id: UUID primary key
- retailer_id: Foreign key
- name
- sku
- category
- unit
- selling_price
- reorder_level
- is_active
- created_at
- updated_at

Purpose: Maintain retailer-specific product information.

SKU must be unique within each retailer account.

### 7.3 inventory_batches

- id: UUID primary key
- product_id: Foreign key
- batch_number
- quantity
- cost_price
- received_date
- expiry_date: Nullable
- created_at

Purpose: Track batch-level inventory and expiry information.

### 7.4 sales

- id: UUID primary key
- retailer_id: Foreign key
- total_amount
- total_cost
- sale_date

Purpose: Maintain completed sales transactions.

### 7.5 sale_items

- id: UUID primary key
- sale_id: Foreign key
- product_id: Foreign key
- batch_id: Foreign key
- quantity
- unit_price
- unit_cost

Purpose: Store product and batch allocations for each sale.

### 7.6 stock_movements

- id: UUID primary key
- batch_id: Foreign key
- movement_type
- quantity_change
- reference_id: Nullable
- reason
- created_at

Purpose: Maintain inventory movement history.

### 7.7 surplus_listings

- id: UUID primary key
- retailer_id: Foreign key
- batch_id: Foreign key
- quantity
- offer_price
- status
- created_at

Purpose: Publish eligible surplus inventory.

### 7.8 surplus_requests

- id: UUID primary key
- listing_id: Foreign key
- buyer_retailer_id: Foreign key
- requested_quantity
- status
- created_at
- updated_at

Purpose: Manage retailer-to-retailer surplus requests.

## 8. Entity Relationship Diagram — Planned

```mermaid
erDiagram
    RETAILERS ||--o{ PRODUCTS : owns
    PRODUCTS ||--o{ INVENTORY_BATCHES : contains
    RETAILERS ||--o{ SALES : records
    SALES ||--|{ SALE_ITEMS : includes
    PRODUCTS ||--o{ SALE_ITEMS : references
    INVENTORY_BATCHES ||--o{ SALE_ITEMS : allocates
    INVENTORY_BATCHES ||--o{ STOCK_MOVEMENTS : tracks
    RETAILERS ||--o{ SURPLUS_LISTINGS : publishes
    INVENTORY_BATCHES ||--o{ SURPLUS_LISTINGS : supplies
    SURPLUS_LISTINGS ||--o{ SURPLUS_REQUESTS : receives
    RETAILERS ||--o{ SURPLUS_REQUESTS : submits
```

## 9. Database Integrity Rules

- Use UUID primary keys.
- Use decimal or numeric types for monetary values.
- Use timezone-aware timestamps.
- Prevent negative stock quantities.
- Validate positive transaction quantities.
- Enforce retailer-specific product ownership.
- Prevent expired stock sales and transfers.
- Prevent overselling.
- Use FEFO for eligible sales batch allocation.
- Use atomic database transactions for sales and transfers.
- Use appropriate row locking for concurrent stock updates.
- Prevent duplicate stock transfers.
- Preserve historical sales records.
- Archive products instead of deleting historical references.
- Add appropriate foreign keys, constraints, and indexes.

These rules must be implemented and tested in the relevant
business modules.

## 10. Authentication Architecture — Implemented and deployed

Module 2 uses Supabase Auth email/password registration, confirmation and login.

```mermaid
sequenceDiagram
    participant U as Retailer
    participant F as Next.js
    participant A as Supabase Auth
    participant B as FastAPI
    participant D as PostgreSQL

    U->>F: Register or login
    F->>A: Authentication request
    A-->>F: Authenticated session and access token
    F->>B: API request with Bearer token
    B->>B: Verify JWT signature and claims
    B->>D: Resolve retailer identity
    D-->>B: Retailer information
    B-->>F: Authorized response
```

Security requirements:

- Verify JWT signature.
- Verify issuer, audience, and expiration.
- Verify the Supabase signing-key configuration.
- Use the verified token subject as user identity.
- Resolve retailer ownership on the backend.
- Never trust client-supplied retailer identity alone.
- Reject unauthorized cross-retailer access.
- Protect business tables against direct unauthorized access.
- Configure database grants and row-level security as needed.

Implementation details:

- Supabase browser/server clients use the publishable key and SSR cookies.
- /auth/callback exchanges a PKCE code for a session; fixed dashboard destination
  avoids arbitrary redirect targets. Local and production callback URLs configured.
- src/proxy.ts refreshes/verifies sessions for /login, /signup, /onboarding and
  /dashboard (including descendants); unauthenticated users cannot enter protected
  routes. Server guards independently call getUser and getSession and check IDs.
- API verifies ES256 using the configured JWKS, cached for 300 seconds, with
  10-second JWKS timeout. Verify signature, algorithm, kid, issuer, audience,
  exp, iat, optional nbf, role authenticated, non-anonymous status, UUID subject
  and usable email. CurrentUser is the reusable FastAPI dependency.
- getRetailerContext resolves own profile. requireRetailerProfile redirects a
  missing profile to onboarding; requireNewRetailer redirects existing profiles
  to dashboard. A backend 401 leads to the verification-error page; other backend
  errors propagate. Improve recovery handling before final release.
- Onboarding posts only validated business fields, with identity/email derived
  from verified token. Logout clears the local Supabase session.
- Dashboard/onboarding render on demand. Cache Components and partialPrefetching
  are disabled/removed for MVP stability after a Date.now prerendering issue.
- Public navbar observes local Supabase auth state for display only; server and
  backend guards enforce security.

The backend uses a privileged DB account that can bypass RLS. All future queries
must enforce retailer isolation; frontend controls alone are not authorization.
Local JWT verification is not immediate session revocation detection.

## 11. Intelligence Architecture — Planned

### Demand Forecasting

Input:

- Historical daily sales quantities.
- Product identity.
- Available sales history.

Method:

- Seven-day and fourteen-day moving averages.
- Regression when sufficient historical data exists.
- Comparison against a simple baseline.
- Non-negative seven-day demand forecasts.
- Explicit fallback for insufficient history.

### Expiry Risk

Potential surplus:

max(0, batch quantity - expected demand before expiry)

Risk classification:

- Low: Below 20 percent.
- Medium: 20 percent to below 50 percent.
- High: 50 percent or above.
- Expired: Separate classification.

Demand must be allocated consistently across batches
using FEFO to avoid counting the same demand repeatedly.

### Smart Discounts

Consider:

- Remaining shelf life.
- Potential surplus.
- Product selling price.
- Product cost.
- Minimum acceptable margin.

Recommendations must be explainable.

No guaranteed sales increase should be claimed.

### Restocking

Recommended quantity:

max(0, forecast demand + safety stock - usable stock)

High expiry risk must be considered before recommending
additional stock.

### Surplus Matching

Consider:

- Product identity.
- Retailer location.
- Available quantity.
- Remaining shelf life.
- Offer price.
- Estimated buyer demand.

Marketplace operations must prevent expired stock transfers,
overselling, and duplicate transfer confirmation.

## 12. Environment Configuration

### Frontend Variables

NEXT_PUBLIC_API_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

Only public configuration belongs in NEXT_PUBLIC variables.

### Backend Variables

APP_ENV
DATABASE_URL
SUPABASE_URL
SUPABASE_JWKS_URL
SUPABASE_JWT_AUDIENCE
ALLOWED_ORIGINS

Private values must be configured locally or through the
deployment provider's environment settings.

The .env.example files contain safe configuration templates.

## 13. Database Migrations

Migration tool: Alembic.

Current baseline revision:

1ae221edc41c

Current database revision:

c78f0ffcc79b (head)

The baseline initializes migration tracking; c78f0ffcc79b creates retailers, adds checks/uniqueness, enables RLS and revokes direct API privileges.
Alembic env.py imports registered models and filters reflected unmanaged tables from autogeneration. Review generated SQL before applying it.

Alembic loads DATABASE_URL from the backend configuration.

No credentials are stored in alembic.ini.

Future migration workflow:

1. Create or update SQLAlchemy models.
2. Import models into the Alembic migration environment.
3. Generate a migration.
4. Review all generated operations.
5. Apply the migration.
6. Verify the database schema and revision.

Never blindly apply autogenerated migrations against Supabase.

Restrict migration scope to application-owned objects and
avoid modifying Supabase-managed tables or schemas.

## 14. Deployment Architecture — Module 2 deployed (developer confirmed)

```mermaid
flowchart LR
    U[Retailer Browser] --> V[Vercel Frontend]
    V --> R[Render FastAPI Backend]
    V --> A[Supabase Authentication]
    R --> P[Supabase PostgreSQL]
```

Existing deployed endpoints (Modules 1–2):

- https://stockrescue-ai.vercel.app/ (Vercel Hobby)
- https://stockrescue-ai-backend.onrender.com/ (Render Free)
- Branch: main. Explicit production CORS origin: https://stockrescue-ai.vercel.app.
- Shared Supabase PostgreSQL. Module 2 schema migrated and verified; updated code deployed (developer confirmed).

Deployment requirements:

- HTTPS public frontend.
- HTTPS public backend.
- Correct production API base URL.
- Explicit production CORS origins.
- Secure environment variable configuration.
- Verified database connectivity.
- Successful production build.
- Verified public application functionality.

Hosting plan limits and availability must be checked
during deployment.

## 15. Health Monitoring

Implemented endpoints:

- GET /health
- GET /health/db

Backend health returns service availability.

Database health executes SELECT 1 against PostgreSQL.

Database connection failure returns HTTP 503 with a
generic error response.

Frontend /status page:

- Checks actual backend availability.
- Checks actual database connectivity through the backend.
- Displays loading, online, and unavailable states.
- Supports manual refresh.
- Displays the last checked timestamp.

Continuous polling is intentionally disabled.

If the backend is unavailable, database status cannot be
independently determined by the frontend.

## 16. Verified implementation

- Module 1 health, public site, service connectivity, deployment and recovery.
- Module 2 real JWT authentication and three retailer endpoints; manual API checks
  10/10 passed, including separate users and identity spoofing rejection.
- Retailer database migration head c78f0ffcc79b. RLS and role read/write restrictions verified.
- Login, signup, email delivery, onboarding persistence, dashboard, logout and
  public navigation tested locally with developer confirmations.
- Earlier backend suite 40/40 passed; latest suite 39/40 with intermittent 503
  during test setup; failed test passed on retry.
- TypeScript, ESLint and frontend production build passed (12/12 static pages,
  authenticated pages dynamic). Module 2 deployment and nine live checks confirmed by developer.

## 17. Known Limitations and Pending Work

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

- Product, inventory, sales, intelligence, marketplace and analytics modules are not implemented.
- Profile edit UI and dedicated email resend flow are not implemented.
- Runtime API response schema validation and recovery UI remain pending.
- Starlette TestClient deprecation warning; ESLint 9 retained for compatibility.
- Sydney database latency and free-tier cold starts may affect reliability.
- Database pool capacity and public health endpoint abuse protection need review.
- The latest intermittent HTTP 503 is not root-caused.
- Module 2 handoff ready; apply the closing documentation commit before starting Module 3 in a new chat. Exact latest commit and deployment logs were not supplied.
