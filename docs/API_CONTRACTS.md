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
Module 2 endpoints are deployed and verified by the developer. Module 3 inventory endpoints are locally implemented and verified; production deployment pending.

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
and created_at. Movement types RECEIPT and ADJUSTMENT are implemented;
SALE is reserved for Module 4. Archived history readable.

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

## 9. Module 4 — Planned Basic Sales, Recommendations and Dashboard

Exact API paths and schemas will be finalized in Module 4. Required behavior:
actual retailer-owned sales, safe atomic stock deduction and SALE movements,
no expired stock sales or overselling, explainable stock/expiry discount
recommendations and basic real-data dashboard KPIs. Advanced forecasting and
restocking optional; no fabricated history. Surplus marketplace and advanced
analytics removed. Do not treat planned endpoints as implemented.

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
is covered by the existing session proxy and requireRetailerProfile guard.

## 12. API Contract Change Rules

Preserve completed interfaces, document and test modifications, use exact
paths, keep frontend/backend in sync, and distinguish planned and implemented
features.

## 13. Current Verification Status

Module 2 earlier full suite 40/40, latest 39/40 with one database 503 during
setup and isolated retry passed. Manual API 10/10 and live checks 9/9
developer-confirmed. Module 3 focused inventory integration tests: 4/4
passed; production build, TypeScript, lint and migration/security checks
passed. Local inventory UI tested; production deployment remains pending.
Use synthetic data only until the documented security exception is resolved.
