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
    C --> E[Retailer, Inventory and Sales Services]
    E --> F[Rule-based Dashboard and Recommendations]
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

### Intelligence Layer — Implemented

Rule-based expiry-aware discounts, restock recommendations and seven-day observed-sales baseline. All output derives from the retailer's real inventory and persisted sales. No trained ML, paid AI API or additional intelligence dependency.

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
│       │   ├── dashboard/inventory/page.tsx
│       │   ├── dashboard/inventory/actions.ts
│       │   ├── dashboard/commerce-actions.ts
│       │   ├── dashboard/sales/page.tsx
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
│       │   ├── inventory/inventory-workspace.tsx
│       │   ├── commerce/
│       │   │   ├── sales-workspace.tsx
│       │   │   ├── sales-table.tsx
│       │   │   └── dashboard-analytics.tsx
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
│           ├── commerce.ts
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
│   │   ├── api/v1/inventory.py
│   │   ├── api/v1/sales.py
│   │   ├── api/v1/dashboard.py
│   │   ├── core/config.py
│   │   ├── core/security.py
│   │   ├── core/exceptions.py
│   │   ├── db/base.py
│   │   ├── db/session.py
│   │   ├── models/retailer.py
│   │   ├── models/product.py
│   │   ├── models/inventory_batch.py
│   │   ├── models/stock_movement.py
│   │   ├── models/sale.py
│   │   ├── schemas/retailer.py
│   │   ├── schemas/inventory.py
│   │   ├── schemas/sales.py
│   │   ├── schemas/dashboard.py
│   │   ├── services/retailer.py
│   │   ├── services/inventory.py
│   │   ├── services/sales.py
│   │   └── services/dashboard.py
│   ├── alembic/env.py
│   ├── alembic/versions/
│   │   ├── 1ae221edc41c_initialize_database_foundation.py
│   │   ├── c78f0ffcc79b_create_retailers_table.py
│   │   ├── e1be387f738d_create_inventory_management_tables.py
│   │   └── f4a8c2d19b70_create_sales_table.py
│   ├── scripts/test_db_connection.py
│   ├── tests/test_health.py
│   ├── tests/test_authentication.py
│   ├── tests/test_retailers.py
│   ├── tests/test_inventory.py
│   ├── tests/test_sales.py
│   ├── tests/test_dashboard.py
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
| /dashboard | Protected business profile, analytics and recommendations |
| /dashboard/inventory | Protected real inventory workspace |
| /dashboard/sales | Protected single-product sales and history |

### Deferred Routes

No marketplace, advanced analytics or refund/cart routes in the Lean MVP.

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

Inventory server actions in frontend/src/app/dashboard/inventory/actions.ts use
requireAuthenticatedUser() and the same API client. The server page uses
requireRetailerProfile(); the existing /dashboard/:path* proxy covers inventory.
The interactive workspace receives product data, not the access token.
Successful stock changes refresh server-derived summaries; failed refresh after a saved mutation is reported separately to discourage duplicate adjustments.

Module 4 uses frontend/src/app/dashboard/commerce-actions.ts, frontend/src/lib/commerce.ts and the commerce components. Protected pages use requireRetailerProfile(); each action retrieves the authenticated session server-side. Sale submission disables duplicate clicks, refreshes data, and requests a history check if outcome is uncertain. No access token is serialized to the UI. Dashboard/sales receive actual backend data; error states do not display fabricated zero KPIs.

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

Business endpoints use the configurable /api/v1 prefix. The retailer, inventory, sales and dashboard routers are registered in app/main.py. app/core/exceptions.py normalizes HTTP and validation exceptions.

### Service Layer

- Retailer profile create/read/update, unique-user enforcement and rollback.
- Inventory product, batch, expiry and stock movement operations in
  app/services/inventory.py. Router resolves retailer from verified token;
  owned_product/owned_batch scope queries to retailer. Private UUIDs are never
  accepted as client-supplied ownership IDs.
- Inventory transactions: all mutating batch operations lock the product row
  first, then the batch where applicable; archival locks the product and checks
  remaining quantity. Receipts and adjustments commit stock and movement together.
  Rollbacks on validation, conflicts or SQLAlchemy errors.
- Batch PATCH cannot write quantity. No destructive product or batch deletion.
- Sales in app/services/sales.py reuse product-first row locking, then lock eligible batches ordered FEFO (expiry ascending, null last, received date, created date and UUID). A sale, stock deductions and SALE movements commit together; router errors roll back. No call to a commit-owning adjustment service.

### Intelligence Layer


app/services/dashboard.py derives real-data today and seven-day metrics, expiry alerts, demand estimates, cost-protected discounts and restock recommendations. See section 11. Dashboard queries are read-only.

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

## 7. Database Schema — Retailers, inventory and sales implemented

Five business tables are implemented. Sales supports one product per sale; batch allocations are recorded as stock movements, not sale_items.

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

### 7.2 products — implemented

| Field | Type / constraint |
|---|---|
| id | UUID PK |
| retailer_id | UUID FK retailers.id, RESTRICT, indexed |
| name | VARCHAR(150), nonblank |
| sku | VARCHAR(60), trimmed uppercase, nonblank |
| category | VARCHAR(100) |
| unit | VARCHAR(30) |
| selling_price | NUMERIC(12,2), non-negative |
| reorder_level | INTEGER, non-negative, default 0 |
| is_active | BOOLEAN, default true |
| created_at / updated_at | TIMESTAMPTZ, default now(); ORM updates updated_at |

Unique (retailer_id, sku), including archived products.

### 7.3 inventory_batches — implemented

| Field | Type / constraint |
|---|---|
| id | UUID PK |
| product_id | UUID FK products.id, RESTRICT, indexed |
| batch_number | VARCHAR(80), nonblank |
| quantity | INTEGER, non-negative, default 0 |
| cost_price | NUMERIC(12,2), non-negative |
| received_date | DATE |
| expiry_date | Nullable DATE, indexed; cannot precede received date |
| created_at | TIMESTAMPTZ, default now() |

Unique (product_id, batch_number). Nullable expiry denotes non-perishable stock.
Quantities are whole-number units; PostgreSQL integer range enforced.

### 7.4 stock_movements — implemented

| Field | Type / constraint |
|---|---|
| id | UUID PK |
| batch_id | UUID FK inventory_batches.id, RESTRICT, indexed |
| movement_type | VARCHAR(20): RECEIPT, ADJUSTMENT, SALE |
| quantity_change | INTEGER, nonzero; receipt positive, sale negative |
| reference_id | Nullable UUID; SALE references the sale ID (logical, not FK) |
| reason | VARCHAR(255), nonblank |
| created_at | TIMESTAMPTZ, default now() |

SALE movements are negative and reference the corresponding sale ID.
All three inventory tables have RLS enabled and all privileges revoked from
PUBLIC, anon, authenticated, service_role; no direct API-role policies.

### 7.5 sales — implemented

| Field | Type / constraint |
|---|---|
| id | UUID primary key |
| retailer_id | UUID FK retailers.id, RESTRICT, indexed |
| product_id | UUID FK products.id, RESTRICT, indexed |
| product_name / product_sku | VARCHAR(150) / VARCHAR(60), historical snapshots |
| quantity | INTEGER, positive |
| unit_price | NUMERIC(12,2), non-negative |
| total_revenue / total_cost | NUMERIC(22,2), total_revenue = quantity × unit_price; cost non-negative |
| sold_at | TIMESTAMPTZ, default now(), indexed |

Gross profit is derived as total_revenue − total_cost and can be negative for manually entered below-cost sales. Aggregate cost is the sum of actual allocated batch costs at sale time; individual batch cost snapshots are not persisted. The sale records product name/SKU and price so subsequent edits do not change historical revenue or profit. Migration f4a8c2d19b70 enables RLS and revokes direct privileges from PUBLIC, anon, authenticated, service_role. No sale edit/refund or sale_items table.

## 8. Entity Relationship Diagram — Implemented Module 4

```mermaid
erDiagram
    RETAILERS ||--o{ PRODUCTS : owns
    RETAILERS ||--o{ SALES : owns
    PRODUCTS ||--o{ INVENTORY_BATCHES : contains
    PRODUCTS ||--o{ SALES : sold
    INVENTORY_BATCHES ||--o{ STOCK_MOVEMENTS : records
    SALES o|..o{ STOCK_MOVEMENTS : logical_reference
```

SALE movement reference_id is a logical link; not an enforced sale FK. Surplus marketplace is removed.

## 9. Database Integrity Rules

- UUIDs, decimal money, timezone-aware timestamps, non-negative quantity/cost,
  retailer-specific SKU and product-specific batch uniqueness.
- Backend validates inputs; ownership scopes every inventory query.
- Stock receipt/adjustment and movement creation commit atomically; product-first
  locking serializes inventory mutations and archival. No concurrent stress test
  has been performed.
- Archive only if total quantity is zero; preserve all historical records.
- IST date classification: expiry < today means expired; 0–7 days near expiry;
  >7 days safe, null expiry non-perishable, zero stock EMPTY. Available = total
  minus expired; low stock if available <= reorder level.
- Sales exclude expired and empty batches, prevent overselling, and use deterministic FEFO ordering and product-first locking; sale financial snapshot and all movements commit together. No independent PostgreSQL concurrent stress test has been completed.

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

## 11. Smart Recommendations — Implemented Module 4

Dashboard is a retailer-scoped read-only summary of active products, positive-quantity batches and sales in the last seven IST calendar days (including today). Windows are converted to UTC boundaries; historic archived-product sales are included in financial metrics.

- Expiry: earlier than today is expired; 0–7 days is near expiry. Expired stock is excluded from eligible sales.
- Discount: only the next available FEFO batch is considered; 30% at 0–1 days, 20% at 2–3 days, 10% at 4–7 days. Round to two decimals and use max(batch cost, discounted price). Skip if selling price <= cost or no effective discount. Suggested quantity is limited to that batch; manually confirm current stock and actual sale price.
- Demand: observed units in past seven calendar days are the next-seven-day baseline; daily average = units / 7. No recent sales is explicitly shown; no trained forecast or fabricated input.
- Restock: triggered by available <= reorder level or available < seven-day demand baseline. Target max(1, 2 × reorder_level, estimated demand); suggested addition max(1, target − available).
- Revenue and gross profit reflect persisted sale financial snapshots, not current product prices. Dashboard windows cover today and last seven days rather than all-time totals.
- Advisory recommendations never automatically change price, place orders or record sales.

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

f4a8c2d19b70 (head)

The baseline initializes migration tracking; c78f0ffcc79b creates retailers, adds checks/uniqueness, enables RLS and revokes direct API privileges.
The e1be387f738d migration creates the three inventory tables with constraints,
indexes and the same backend-only access strategy. f4a8c2d19b70 adds sales, financial constraints, indexes and restricted direct access. Upgrade, current/head comparison and Alembic check passed.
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

## 14. Deployment Architecture — Module 3 deployed (developer confirmed)

```mermaid
flowchart LR
    U[Retailer Browser] --> V[Vercel Frontend]
    V --> R[Render FastAPI Backend]
    V --> A[Supabase Authentication]
    R --> P[Supabase PostgreSQL]
```

Existing deployed endpoints (Modules 1–3):

- https://stockrescue-ai.vercel.app/ (Vercel Hobby)
- https://stockrescue-ai-backend.onrender.com/ (Render Free)
- Branch: main. Explicit production CORS origin: https://stockrescue-ai.vercel.app.
- Shared Supabase PostgreSQL. Module 3 code (78ee573) is the last confirmed production deployment. Module 4 migration applied locally; Module 4 Git push and live verification pending.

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

- Module 3 closure: commit 78ee573 on main, synchronized with origin/main at Module 4 entry; developer confirmed deployed inventory endpoints, archived history, product and batch creation, persisted data, protected route and unauthenticated API rejection.
- Module 4 sales migration: e1be387f738d → f4a8c2d19b70 (head); current and heads match, Alembic check reported no new upgrade operations. Sales table RLS enabled; SELECT, INSERT, UPDATE and DELETE all denied for anon, authenticated and service_role (read-only SQL verification).
- Sales tests: 8 passed in 1.02 s. Full backend regression after sales: 52 passed, 1 existing Starlette TestClient deprecation warning, 135.66 s.
- After adding dashboard: combined focused sales/dashboard tests 14 passed in 1.21 s (includes the same 8 sales tests and 6 new dashboard tests). No fresh full suite has been run after the dashboard additions.
- OpenAPI registration verified locally: /api/v1/sales and /api/v1/dashboard/summary.
- Frontend TypeScript and Next.js 16.5.1 production build passed (14/14 static-generation tasks; /dashboard/sales is dynamic). Initial ESLint failed on one unescaped apostrophe in the dashboard heading; text-only fix applied and npm run lint passed with no errors or warnings.
- Developer screenshots and logs confirm local dashboard, actual sale recording, Test Curd available stock 4 → 3, revenue ₹10, cost ₹12, gross profit −₹2, expiry alerts, restock suggestion of 3 units, and item price update to ₹20 yielding a 30% suggested discount (₹14; batch cost ₹12).
- Local server actions and dashboard/inventory/sales routes returned HTTP 200. No independent full concurrent PostgreSQL stress test, comprehensive security audit, or Module 4 production smoke verification is claimed.

## 17. Known Limitations and Pending Work

The earlier database password exposure remains an unresolved security exception. Use synthetic data only until the password is rotated, hosted/local configuration is updated, and connectivity is retested. Do not commit actual .env files, credentials or tokens. The sales migration enables RLS and revokes direct table privileges from PUBLIC, anon, authenticated and service_role; a read-only live query confirmed RLS enabled and all four tested table privileges denied for anon, authenticated and service_role. The privileged backend must enforce retailer ownership regardless of RLS. No comprehensive security audit or immediate JWT-revocation guarantee is claimed.
- Single-product sales only; no refunds/cart, idempotency key, separate per-batch cost snapshot or all-time dashboard totals.
- Forecast is a naive recent-sales baseline; limited history and partial current day can affect estimates.
- Profile edit UI, dedicated email resend, runtime API schema validation and comprehensive accessibility/recovery/security review remain pending.
- Starlette TestClient deprecation, Next.js smooth-scroll warning in dev, free-tier cold starts, Sydney latency and database pool review remain known limitations.
- Initial dashboard lint apostrophe corrected; npm run lint passed. Module 4 production verification and final submission pending.
