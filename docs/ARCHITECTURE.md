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
    B --> D[Supabase Auth - Planned]
    D -. JWT .-> B
    C --> E[Business Services - Planned]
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

```text
stockrescue-ai/
├── frontend/
│   ├── public/
│   │   └── logo.svg
│   ├── src/
│   │   ├── app/
│   │   │   ├── about/
│   │   │   │   └── page.tsx
│   │   │   ├── status/
│   │   │   │   └── page.tsx
│   │   │   ├── globals.css
│   │   │   ├── icon.svg
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── brand/
│   │   │   │   └── brand-logo.tsx
│   │   │   ├── layout/
│   │   │   │   ├── entrance-animation.tsx
│   │   │   │   ├── public-navbar.tsx
│   │   │   │   └── public-footer.tsx
│   │   │   ├── system/
│   │   │   │   └── system-status.tsx
│   │   │   └── ui/
│   │   │       └── button.tsx
│   │   └── lib/
│   │       ├── api.ts
│   │       └── utils.ts
│   ├── .env.example
│   ├── .env.local
│   ├── components.json
│   ├── package.json
│   └── package-lock.json
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   ├── core/
│   │   │   └── config.py
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   └── session.py
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── intelligence/
│   │   └── main.py
│   ├── alembic/
│   │   ├── versions/
│   │   │   └── 1ae221edc41c_initialize_database_foundation.py
│   │   ├── env.py
│   │   └── script.py.mako
│   ├── scripts/
│   │   └── test_db_connection.py
│   ├── tests/
│   │   └── test_health.py
│   ├── .env
│   ├── .env.example
│   ├── alembic.ini
│   └── requirements.txt
├── docs/
│   ├── PROJECT_CONTEXT.md
│   ├── ARCHITECTURE.md
│   ├── API_CONTRACTS.md
│   ├── PROGRESS.md
│   └── TEST_REPORT.md
└── .gitignore
```

This is a simplified foundation structure.
Generated files and package initialization files are omitted.

Private environment files exist locally but must not be
included in the Git repository.

README.md and render.yaml will be prepared before deployment.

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

### Planned Routes

- /login
- /register
- /onboarding
- /dashboard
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
- Default 30-second request timeout.
- Fresh requests without caching.
- Reusable health endpoint functions.

Authentication headers and runtime validation will be
integrated in future modules.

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

Business endpoints will use the /api/v1 prefix.

### Service Layer

Responsible for:

- Business rules.
- Inventory management.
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

## 7. Database Schema — Planned

The following tables are approved for future implementation.

No business tables have been created during Module 1.

### 7.1 retailers

- id: UUID primary key
- user_id: UUID, unique
- owner_name
- store_name
- email
- phone
- city
- pincode
- created_at

Purpose: Store retailer identity and business information.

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

## 10. Authentication Architecture — Planned

Authentication will be implemented in Module 2.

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

The backend database connection currently uses a privileged
PostgreSQL account. Application-level authorization and
database access restrictions are mandatory before exposing
business operations.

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

1ae221edc41c (head)

The baseline migration initializes migration tracking only.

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

## 14. Deployment Architecture — Planned

```mermaid
flowchart LR
    U[Retailer Browser] --> V[Vercel Frontend]
    V --> R[Render FastAPI Backend]
    V --> A[Supabase Authentication]
    R --> P[Supabase PostgreSQL]
```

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

## 16. Verified Foundation

- Frontend production build successful.
- ESLint and TypeScript checks successful.
- PostgreSQL connectivity verified.
- SQLAlchemy session verified.
- Alembic baseline migration applied.
- Ten backend automated tests passed.
- Frontend-to-backend communication verified.
- Backend-to-database communication verified.
- Offline detection and recovery verified.

## 17. Known Limitations and Pending Work

- Business models and tables are not implemented yet.
- Authentication and retailer isolation are pending.
- JWT signing-key configuration requires verification.
- Intelligence algorithms are planned, not implemented.
- Public deployment is pending.
- System Status navigation integration is pending.
- API response runtime schema validation is pending.
- Starlette TestClient reports an httpx deprecation warning.
- ESLint 9 is retained for dependency compatibility.
- Database region is Sydney rather than an India region.
- Database connection capacity requires deployment review.
- Public database health endpoint abuse protection should
  be reviewed before final production release.

---

StockRescue AI
Rescue stock. Grow smarter.
## Module 1 - Deployed Architecture

- Frontend: Vercel Hobby, Next.js.
- Backend: Render Free, FastAPI, Python 3.11.9.
- Database: Supabase PostgreSQL, Sydney.
- Deployment branch: main.
- Backend health endpoint: /health.
- Database health endpoint: /health/db.
- API timeout: 90 seconds.
- Alembic baseline: 1ae221edc41c.
- Production CORS origin: https://stockrescue-ai.vercel.app.
- Local development origins retained.
