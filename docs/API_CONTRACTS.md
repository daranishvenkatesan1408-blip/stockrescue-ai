# StockRescue AI — API Contracts

## 1. API Overview

- API Name: StockRescue AI API
- Current Version: 0.1.0
- Architecture: REST API
- Data Format: JSON
- Backend Framework: FastAPI
- Business API Prefix: /api/v1

### Local Development

Backend Base URL:
http://127.0.0.1:8000

Frontend Base URL:
http://localhost:3000

Production base URL: https://stockrescue-ai-backend.onrender.com
Production frontend: https://stockrescue-ai.vercel.app
Module 2 and Module 3 endpoints are deployed and verified by the developer. Module 4 sales and dashboard paths are registered and locally verified; production deployment pending.

## 2. API Documentation

FastAPI automatically generates interactive API documentation.

- Swagger UI: /docs
- ReDoc: /redoc
- OpenAPI Schema: /openapi.json

Local Swagger URL:
http://127.0.0.1:8000/docs

## 3. Standard Request Headers

Content-Type: application/json
Accept: application/json

Protected retailer endpoints additionally require:

Authorization: Bearer ACCESS_TOKEN

Authentication is implemented using Supabase ES256 access tokens; no separate FastAPI password-login API is required.

## 4. Standard Response Format

### Successful Response

```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully"
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message"
  }
}
```

This is the approved response format for business endpoints.

HTTP exceptions and request validation errors are normalized by
backend/app/core/exceptions.py. Validation error responses include details
with field and message, for example:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the submitted information.",
    "details": [{"field": "body.phone", "message": "Invalid phone format"}]
  }
}
```

The field/message above is illustrative; Pydantic supplies actual validation
messages. HTTP 401 responses include the WWW-Authenticate: Bearer header.
Unhandled server exceptions are not guaranteed to follow this envelope.
Swagger error response schemas are not yet fully documented.

## 5. HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid business operation |
| 401 | Authentication required or invalid |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Resource conflict |
| 422 | Request validation failed |
| 429 | Too many requests |
| 500 | Internal server error |
| 503 | Service temporarily unavailable |

## 6. Implemented Endpoints — Module 1

### 6.1 Root Endpoint

Method: GET

Path: /

Authentication: Not required

Response status: 200

```json
{
  "success": true,
  "data": {
    "name": "StockRescue AI API",
    "version": "0.1.0",
    "documentation": "/docs",
    "health": "/health"
  },
  "message": "Welcome to StockRescue AI API"
}
```

### 6.2 Backend Health

Method: GET

Path: /health

Authentication: Not required

Response status: 200

```json
{
  "success": true,
  "data": {
    "service": "stockrescue-ai-backend",
    "status": "healthy",
    "version": "0.1.0",
    "environment": "development"
  },
  "message": "Backend service is running"
}
```

The environment value depends on APP_ENV.

This endpoint verifies backend availability only.

### 6.3 Database Health

Method: GET

Path: /health/db

Authentication: Not required

Successful response status: 200

```json
{
  "success": true,
  "data": {
    "database": "postgresql",
    "status": "connected"
  },
  "message": "Database connection is healthy"
}
```

Failure response status: 503

```json
{
  "success": false,
  "error": {
    "code": "DATABASE_UNAVAILABLE",
    "message": "Database is temporarily unavailable"
  }
}
```

Implementation:

- Executes SELECT 1 against PostgreSQL.
- Uses the SQLAlchemy engine.
- Does not expose database credentials.
- Does not expose internal exception details.

### 6.4 Documentation Endpoints

| Method | Path | Status |
|---|---|---|
| GET | /docs | Implemented |
| GET | /redoc | Implemented |
| GET | /openapi.json | Implemented |

## 7. Implemented Authentication and Retailer APIs — Module 2

Supabase Auth manages email/password registration, verification, login,
logout and access tokens. FastAPI verifies ES256 signatures via JWKS and
validates issuer, audience, expiration, issued-at, optional not-before,
authenticated role, non-anonymous state, UUID subject and email.

### Retailer Endpoints

| Method | Path | Success |
|---|---|---|
| POST | /api/v1/retailers | 201 Created |
| GET | /api/v1/retailers/me | 200 OK |
| PATCH | /api/v1/retailers/me | 200 OK |

Authentication: Required for all three methods.

POST body:

```json
{
  "owner_name": "Example Owner",
  "store_name": "Example Retail Store",
  "phone": "9876543210",
  "city": "Coimbatore",
  "pincode": "641001"
}
```

PATCH accepts a nonempty subset of those fields:

```json
{
  "store_name": "Updated Retail Store",
  "city": "Salem",
  "pincode": "636001"
}
```

| Field | Validation |
|---|---|
| owner_name | Trimmed 2–100 characters |
| store_name | Trimmed 2–150 characters |
| phone | String of 10 digits, starts with 6–9 |
| city | Trimmed 2–100 characters |
| pincode | String of 6 digits, first digit nonzero |

All five fields are required on creation. Explicit nulls, empty PATCH bodies
and unknown fields are rejected. Pincode and phone checks validate format,
not ownership or actual postal locality. user_id, email, id and created_at
are not writable request parameters. Identity and email come from the
verified JWT; email is synchronized from it when updating.

Example successful response (illustrative UUIDs and timestamp):

```json
{
  "success": true,
  "data": {
    "id": "11111111-1111-4111-8111-111111111111",
    "user_id": "22222222-2222-4222-8222-222222222222",
    "owner_name": "Example Owner",
    "store_name": "Example Retail Store",
    "email": "retailer@example.com",
    "phone": "9876543210",
    "city": "Coimbatore",
    "pincode": "641001",
    "created_at": "2026-12-12T08:45:31Z"
  },
  "message": "Retailer profile created successfully."
}
```

Successful GET and PATCH return the same data shape, with respective
messages "Retailer profile retrieved successfully." and
"Retailer profile updated successfully." No profile delete/list API exists.

| Error status | Code | Condition |
|---|---|---|
| 401 | AUTHENTICATION_REQUIRED | No applicable Bearer credentials |
| 401 | INVALID_AUTHENTICATION_SCHEME | Wrong scheme if received by dependency |
| 401 | INVALID_ACCESS_TOKEN | Invalid, expired or unacceptable token |
| 404 | RETAILER_NOT_FOUND | GET/PATCH without own profile |
| 409 | RETAILER_ALREADY_EXISTS | Duplicate profile POST |
| 422 | VALIDATION_ERROR | Invalid input or extra fields |
| 503 | AUTHENTICATION_UNAVAILABLE | Verification service unavailable |
| 503 | DATABASE_UNAVAILABLE | Retailer database operation failure |

GET 404 with RETAILER_NOT_FOUND is the onboarding signal. Frontend currently
maps profile GET 404 to null; all other failures propagate. Only verified JWT
identity scopes requests; a unique user_id protects against duplicate creation.
Cross-user access, updates, identity spoofing and email override were tested.

Implementation: backend/app/api/v1/retailers.py, backend/app/api/dependencies.py,
backend/app/services/retailer.py, backend/app/schemas/retailer.py and
backend/app/core/security.py.

The following Modules 3–7 contracts remain proposed, subject to Lean MVP scope.

## 8. Implemented Inventory APIs — Module 3

All routes require a verified bearer token and an existing retailer profile.
Resource ownership is checked through the retailer, product and batch
relationships; another retailer’s resource returns 404. The router uses the
same success/error envelopes as Module 2.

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

### Product payload and response

POST example (synthetic):

```json
{
  "name": "Test Milk",
  "sku": "MILK-001",
  "category": "Dairy",
  "unit": "Packet",
  "selling_price": "30.00",
  "reorder_level": 5
}
```

Name 1–150, SKU 1–60 (trimmed uppercase), category 1–100, unit 1–30.
Money is non-negative decimal with up to 12 digits and 2 decimal places.
Reorder level is a whole integer from 0 to 2147483647, default 0. PATCH accepts
a nonempty subset of these fields; no explicit null for any. Unknown fields,
including retailer_id and is_active, are rejected.

GET list parameters: search (max 150 characters, case-insensitive name, SKU
or category; default empty) and include_archived (boolean, default false).
GET returns a list; create/read/update/archive return one product object.

Product data fields: id, retailer_id, name, sku, category, unit, selling_price
(decimal string), reorder_level, is_active, created_at, updated_at,
batch_count, total_quantity, available_quantity, expired_quantity,
near_expiry_quantity, safe_quantity, low_stock.

DELETE safely sets is_active=false only when total_quantity is zero. Archived
products remain readable by owner, SKU remains reserved, and batch/movement
history is retained. No restore endpoint in Module 3. Archived product
mutations are forbidden.

### Batch payload and response

POST example (synthetic):

```json
{
  "batch_number": "BATCH-001",
  "quantity": 4,
  "cost_price": "20.00",
  "received_date": "2026-12-12",
  "expiry_date": "2026-12-15"
}
```

Batch number: trimmed 1–80 characters, unique per product.
Quantity: integer 0–2147483647. Cost price: non-negative NUMERIC(12,2).
Expiry may be null; otherwise not earlier than received date.
Positive initial quantity creates a RECEIPT movement atomically.

PATCH accepts a nonempty subset of batch_number, cost_price, received_date,
expiry_date. Only expiry_date may be null. Resulting merged dates are
validated. Quantity is prohibited in PATCH; use adjustments instead.

Batch response fields: id, product_id, batch_number, quantity, cost_price
(decimal string), received_date, expiry_date, created_at, expiry_status,
days_to_expiry (nullable). The list sorts by earliest expiry, null last.

### Expiry and stock summary definitions

IST calendar dates: EXPIRED if expiry before today; NEAR_EXPIRY if 0–7 days
inclusive; SAFE beyond 7 days; NON_PERISHABLE if expiry null; EMPTY when
quantity is zero. Safe quantity includes safe and non-perishable inventory.
Available = total − expired. Low stock is available <= reorder_level.
These are rule-based, not trained predictions.

### Stock adjustments and history

POST /api/v1/batches/{id}/adjustments

```json
{
  "quantity_change": -4,
  "reason": "Synthetic damaged inventory"
}
```

Signed nonzero integer, range -2147483647 to 2147483647; reason trimmed 1–255
characters. Resulting quantity must be 0–2147483647. Returns updated batch.
Product row then batch row locked; update and ADJUSTMENT record share a
single transaction. No client ownership fields accepted.

GET movements: limit (1–500, default 100); newest first. Returns array of
id, batch_id, movement_type, quantity_change, reference_id (nullable), reason
and created_at. Movement types RECEIPT, ADJUSTMENT and SALE are implemented; SALE movements are negative and reference the sale ID. Archived history readable.

### Inventory error codes

| Status | Code | Condition |
|---|---|---|
| 401 | AUTHENTICATION_REQUIRED / INVALID_ACCESS_TOKEN | Missing or invalid token (existing auth dependency) |
| 404 | RETAILER_NOT_FOUND | Profile missing |
| 404 | PRODUCT_NOT_FOUND | Product unavailable or not owned |
| 404 | BATCH_NOT_FOUND | Batch unavailable or not owned |
| 409 | DUPLICATE_SKU | SKU already exists in retailer |
| 409 | DUPLICATE_BATCH_NUMBER | Batch number already exists in product |
| 409 | PRODUCT_ARCHIVED | Archive is read-only |
| 409 | PRODUCT_HAS_STOCK | Nonempty product cannot be archived |
| 409 | INSUFFICIENT_STOCK | Adjustment would result in negative quantity |
| 409 | INVENTORY_CONFLICT | Other integrity constraint conflict |
| 422 | VALIDATION_ERROR | Schema validation, unknown field, invalid UUID, etc. |
| 422 | INVALID_EXPIRY_DATE | Batch edit would create invalid date ordering |
| 422 | QUANTITY_LIMIT_EXCEEDED | Adjustment exceeds integer limit |
| 503 | DATABASE_UNAVAILABLE / AUTHENTICATION_UNAVAILABLE | Database or authentication service unavailable |

Unexpected errors must not disclose credentials. Backend errors are normalized
through app/core/exceptions.py. Inventory router is app/api/v1/inventory.py,
schemas app/schemas/inventory.py and services app/services/inventory.py.

## 9. Module 4 — Implemented Sales, Recommendations and Dashboard

All Module 4 operations require verified Supabase bearer token and own retailer profile. Reuse inventory router's execute helper, error envelopes and ownership checks. No client-supplied retailer ID, totals or cost figures.

| Method | Endpoint | Success |
|---|---|---|
| POST | /api/v1/sales | 201, create sale and atomically deduct eligible batches |
| GET | /api/v1/sales | 200, own sale history |
| GET | /api/v1/dashboard/summary | 200, retailer dashboard and recommendations |

### POST /api/v1/sales

Illustrative synthetic payload (product_id must be an existing owned active product):

```json
{
  "product_id": "11111111-1111-4111-8111-111111111111",
  "quantity": 2,
  "unit_price": "14.00"
}
```

- product_id: UUID. quantity: strict whole integer, 1–2147483647.
- unit_price: optional non-negative decimal (12 precision, 2 scale); omitted or null uses listed product price.
- Reject unknown fields, missing/invalid token, unowned/archived product and insufficient eligible stock.
- Sale locks product first, then eligible batches (non-expired, quantity > 0), FEFO, null expiry last; tie-break received date, created_at, id.
- On success: financial snapshots, batch decrements and SALE movements with reference_id=sale.id committed together. No cart, sale edits/refunds or idempotency endpoint.
- A manually entered sale price may be below cost; gross profit can be negative. Smart *recommendations* are cost-protected, not a mandatory price floor on all sales.

Success data fields: id, retailer_id, product_id, product_name, product_sku, quantity, unit_price, total_revenue, total_cost, sold_at, gross_profit. Decimal monetary values are serialized as strings. gross_profit = total_revenue − total_cost. Cost is aggregate actual allocated batch cost, not current product cost or a per-batch cost snapshot.

### GET /api/v1/sales

limit: 1–200, default 100. offset: non-negative, default 0. Returns array of sale objects newest sold_at then id first; owner scoped, including historical archived products.

### GET /api/v1/dashboard/summary

Returns object with:
- as_of: IST date; currency: INR.
- inventory: total_products (active), total_quantity, available_quantity, expired_quantity, near_expiry_quantity, low_stock_products, available_stock_cost, near_expiry_stock_cost, expired_stock_cost.
- today_sales, last_7_days_sales: transactions, units_sold, revenue, gross_profit.
- sales_trend: seven chronological entries, each with date plus the SalesMetrics fields; zero entries represent no recorded sales on that day.
- expiry_alerts: product_id, product_name, batch_id, batch_number, expiry_date, days_to_expiry, quantity, status (EXPIRED or NEAR_EXPIRY).
- demand_forecasts: product_id, product_name, product_sku, available_quantity, units_sold_last_7_days, average_daily_units, estimated_next_7_days, has_recent_sales.
- restock_recommendations: product_id, product_name, product_sku, available_quantity, reorder_level, estimated_next_7_days, suggested_restock_quantity, reason.
- discount_recommendations: product_id, product_name, batch_id, batch_number, days_to_expiry, batch_quantity, current_price, suggested_price, discount_percent, reason.

Financial measures use IST today and last seven calendar days including today. Last-seven-day units become the next-seven-day naive baseline; no trained ML. Restock if available <= reorder or available < estimate; target max(1, 2 × reorder, estimate); suggested addition max(1, target − available). Discount next eligible FEFO batch only: 30% at 0–1 days, 20% at 2–3, 10% at 4–7; floor at batch cost, skip if no effective positive discount. Recommendations never auto-apply or place orders.

### Module 4 errors

| Status | Code | Condition |
|---|---|---|
| 401 | AUTHENTICATION_REQUIRED / INVALID_ACCESS_TOKEN | Missing or invalid token |
| 404 | RETAILER_NOT_FOUND | Missing profile |
| 404 | PRODUCT_NOT_FOUND | Product unavailable/not owned |
| 409 | PRODUCT_ARCHIVED | Archived product cannot be sold |
| 409 | INSUFFICIENT_STOCK | Requested quantity exceeds eligible non-expired quantity |
| 409 | INVENTORY_CONFLICT | Database constraint conflict, using shared inventory error handler |
| 422 | VALIDATION_ERROR | Invalid body or query parameters |
| 503 | DATABASE_UNAVAILABLE / AUTHENTICATION_UNAVAILABLE | Service unavailable |

Relevant files: backend/app/api/v1/sales.py, dashboard.py; app/schemas/sales.py, dashboard.py; app/services/sales.py, dashboard.py; app/models/sale.py.

## 10. Authorization and Data Conventions

- Verified JWT subject → retailer profile → scoped business queries.
- CORS is not authorization; direct Supabase API roles denied business-table access.
- UUID strings; ISO dates YYYY-MM-DD; timezone-aware ISO timestamps.
- INR; decimal monetary values (inventory response serialized as strings).
- Whole-number stock units; snake_case JSON; explicit null for nullable dates.
- Every future mutation must validate input and use atomic transactions.
- No real data while the database password rotation exception remains open.

## 11. Frontend API Integration

frontend/src/lib/api.ts provides apiRequest, ApiResponse and ApiError, 90-second
timeout and no request cache. Retailer requests live in lib/retailer.ts.
Inventory server actions: app/dashboard/inventory/actions.ts. They obtain the
verified current session server-side for each action and use the shared client.
The inventory workspace receives data, not access tokens. Path /dashboard/inventory
is covered by the existing session proxy and requireRetailerProfile guard. Module 4 commerce actions in app/dashboard/commerce-actions.ts reuse the same authenticated request helper for sales, dashboard, and product listing; server-only access token. Typed response contracts are in frontend/src/lib/commerce.ts. /dashboard/sales uses protected page guard.

## 12. API Contract Change Rules

Preserve completed interfaces, document and test modifications, use exact
paths, keep frontend/backend in sync, and distinguish planned and implemented
features.

## 13. Current Verification Status

- Module 3 closure: commit 78ee573 on main, synchronized with origin/main at Module 4 entry; developer confirmed deployed inventory endpoints, archived history, product and batch creation, persisted data, protected route and unauthenticated API rejection.
- Module 4 sales migration: e1be387f738d → f4a8c2d19b70 (head); current and heads match, Alembic check reported no new upgrade operations. Sales table RLS enabled; SELECT, INSERT, UPDATE and DELETE all denied for anon, authenticated and service_role (read-only SQL verification).
- Sales tests: 8 passed in 1.02 s. Full backend regression after sales: 52 passed, 1 existing Starlette TestClient deprecation warning, 135.66 s.
- After adding dashboard: combined focused sales/dashboard tests 14 passed in 1.21 s (includes the same 8 sales tests and 6 new dashboard tests). No fresh full suite has been run after the dashboard additions.
- OpenAPI registration verified locally: /api/v1/sales and /api/v1/dashboard/summary.
- Frontend TypeScript and Next.js 16.5.1 production build passed (14/14 static-generation tasks; /dashboard/sales is dynamic). Initial ESLint failed on one unescaped apostrophe in the dashboard heading; text-only fix applied and npm run lint passed with no errors or warnings.
- Developer screenshots and logs confirm local dashboard, actual sale recording, Test Curd available stock 4 → 3, revenue ₹10, cost ₹12, gross profit −₹2, expiry alerts, restock suggestion of 3 units, and item price update to ₹20 yielding a 30% suggested discount (₹14; batch cost ₹12).
- Local server actions and dashboard/inventory/sales routes returned HTTP 200. No independent full concurrent PostgreSQL stress test, comprehensive security audit, or Module 4 production smoke verification is claimed.

Use synthetic data only until the documented security exception is resolved.
