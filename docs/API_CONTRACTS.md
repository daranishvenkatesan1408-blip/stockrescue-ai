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

Production URLs will be documented after deployment.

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

Protected endpoints will additionally require:

Authorization: Bearer ACCESS_TOKEN

Authentication will be implemented in Module 2.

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

FastAPI's default validation and HTTP error responses
are not yet normalized into this format.

Centralized exception handling will be implemented
during subsequent development.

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

## 7. Planned Authentication and Retailer APIs

Module 2: Authentication and Retailer Management.

Supabase Auth will manage registration, login, session
management, and access token generation.

FastAPI will verify Supabase access tokens.

### Retailer Endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | /api/v1/retailers | Create retailer profile |
| GET | /api/v1/retailers/me | Get current retailer profile |
| PATCH | /api/v1/retailers/me | Update retailer profile |

Authentication: Required.

Proposed retailer creation request:

```json
{
  "owner_name": "Example Owner",
  "store_name": "Example Retail Store",
  "phone": "9876543210",
  "city": "Coimbatore",
  "pincode": "641001"
}
```

User identity must be derived from the verified JWT.

Email must be obtained from a trusted authenticated source.

The client must not control retailer ownership identifiers.

Duplicate retailer profiles must be prevented.

Final validation rules will be defined in Module 2.

## 8. Planned Inventory APIs

Module 3: Inventory Management.

Authentication: Required.

### Product Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/products | List retailer products |
| POST | /api/v1/products | Create product |
| GET | /api/v1/products/{id} | Get product details |
| PATCH | /api/v1/products/{id} | Update product |
| DELETE | /api/v1/products/{id} | Archive product |

Proposed product creation request:

```json
{
  "name": "Milk",
  "sku": "MILK-500",
  "category": "Dairy",
  "unit": "packet",
  "selling_price": 30.00,
  "reorder_level": 10
}
```

### Inventory Batch Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/products/{id}/batches | List product batches |
| POST | /api/v1/products/{id}/batches | Create inventory batch |
| PATCH | /api/v1/batches/{id} | Update batch information |
| POST | /api/v1/batches/{id}/adjustments | Adjust stock |

Proposed batch creation request:

```json
{
  "batch_number": "BATCH-001",
  "quantity": 50,
  "cost_price": 24.00,
  "received_date": "2026-12-12",
  "expiry_date": "2026-12-18"
}
```

Proposed stock adjustment request:

```json
{
  "quantity_change": -5,
  "reason": "Damaged inventory"
}
```

Inventory rules:

- SKU must be unique within each retailer account.
- Stock quantities must not become negative.
- Product ownership must be verified.
- Batch ownership must be verified.
- Stock adjustments must create movement records.
- Historical products should be archived rather than deleted.
- Expiry dates may be null for non-perishable products.

## 9. Planned Sales APIs

Module 4: Sales Management.

Authentication: Required.

| Method | Path | Purpose |
|---|---|---|
| POST | /api/v1/sales | Record sale |
| GET | /api/v1/sales | List sales |
| GET | /api/v1/sales/{id} | Get sale details |

Proposed sale creation request:

```json
{
  "items": [
    {
      "product_id": "PRODUCT_UUID",
      "quantity": 3
    }
  ]
}
```

Backend responsibilities:

- Validate retailer ownership.
- Validate available usable stock.
- Allocate eligible batches using FEFO.
- Prevent expired inventory sales.
- Prevent overselling.
- Calculate prices and costs on the backend.
- Record sale and sale items.
- Update inventory quantities.
- Record stock movements.
- Commit all changes atomically.

Discounted sale price handling will be finalized
during Module 4 and Module 5.

Client-supplied totals must not be trusted.

## 10. Planned Intelligence APIs

Module 5: AI Intelligence Engine.

Authentication: Required.

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/insights/expiry-risk | Identify expiry risks |
| GET | /api/v1/insights/forecast/{product_id} | Forecast product demand |
| GET | /api/v1/insights/discounts | Get discount recommendations |
| GET | /api/v1/insights/restocking | Get restocking recommendations |
| GET | /api/v1/insights/recommendations | Get consolidated recommendations |

### Expiry Risk Response Requirements

- Product identifier and name.
- Inventory batch identifier.
- Available quantity.
- Expiry date.
- Remaining shelf life.
- Estimated demand before expiry.
- Potential surplus quantity.
- Risk percentage.
- Risk classification.
- Recommendation reason.

Risk levels:

- LOW: Below 20 percent.
- MEDIUM: 20 percent to below 50 percent.
- HIGH: 50 percent or above.
- EXPIRED: Separate classification.

### Demand Forecast Response Requirements

- Product identifier.
- Historical data availability.
- Forecasting method.
- Forecast period.
- Daily predicted demand.
- Total predicted demand.
- Baseline comparison when sufficient data exists.
- Data limitations.

Forecast horizon: Seven days.

### Smart Discount Response Requirements

- Product and batch information.
- Current selling price.
- Recommended discount percentage.
- Recommended selling price.
- Expiry urgency.
- Potential surplus.
- Recommendation explanation.

Recommendations must respect configured minimum margins.

### Restocking Response Requirements

- Product information.
- Current usable stock.
- Forecast demand.
- Safety stock.
- Recommended reorder quantity.
- Expiry risk considerations.
- Recommendation explanation.

Intelligence outputs must use actual retailer data.

Insufficient data must be clearly communicated.

Predictions must not be fabricated.

## 11. Planned Surplus Marketplace APIs

Module 6: Surplus Marketplace.

Authentication: Required.

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/surplus/listings | Discover available listings |
| POST | /api/v1/surplus/listings | Publish surplus listing |
| GET | /api/v1/surplus/matches | Get relevant matches |
| PATCH | /api/v1/surplus/listings/{id} | Update listing |
| POST | /api/v1/surplus/listings/{id}/requests | Request surplus stock |
| GET | /api/v1/surplus/requests | List incoming and outgoing requests |
| PATCH | /api/v1/surplus/requests/{id}/status | Manage request status |

Proposed listing creation request:

```json
{
  "batch_id": "BATCH_UUID",
  "quantity": 20,
  "offer_price": 22.00
}
```

Proposed purchase request:

```json
{
  "requested_quantity": 10
}
```

Marketplace workflow:

1. Retailer publishes eligible surplus inventory.
2. Other retailers discover matching listings.
3. Buyer submits a request.
4. Seller accepts or rejects the request.
5. Authorized parties confirm the transfer.
6. Inventory and movement records are updated atomically.

Marketplace rules:

- Prevent expired inventory listings and transfers.
- Prevent requests exceeding available quantity.
- Prevent self-purchase requests.
- Verify seller and buyer permissions.
- Prevent duplicate stock transfers.
- Revalidate available inventory before transfer.
- Preserve transaction history.

Exact request status transitions and confirmation
permissions will be finalized in Module 6.

Online payment processing is outside the MVP scope.

## 12. Planned Analytics APIs

Module 7: Dashboard and Analytics.

Authentication: Required.

| Method | Path | Purpose |
|---|---|---|
| GET | /api/v1/analytics/overview | Dashboard summary |
| GET | /api/v1/analytics/sales-trends | Sales trends |
| GET | /api/v1/analytics/inventory | Inventory analytics |
| GET | /api/v1/analytics/waste-risk | Expiry and waste risk |

Analytics requirements:

- Use actual database records.
- Scope results to the authenticated retailer.
- Support relevant date filters.
- Calculate revenue and cost consistently.
- Distinguish actual losses from estimated risk.
- Return meaningful empty states.
- Do not generate fake chart values.

## 13. Planned Error Codes

| Error Code | Meaning |
|---|---|
| UNAUTHORIZED | Missing or invalid authentication |
| FORBIDDEN | Operation not permitted |
| VALIDATION_ERROR | Invalid request data |
| RETAILER_NOT_FOUND | Retailer profile missing |
| RETAILER_ALREADY_EXISTS | Duplicate retailer profile |
| PRODUCT_NOT_FOUND | Product unavailable |
| DUPLICATE_SKU | SKU already exists |
| BATCH_NOT_FOUND | Inventory batch unavailable |
| INSUFFICIENT_STOCK | Requested stock unavailable |
| EXPIRED_STOCK | Expired inventory operation |
| INVALID_QUANTITY | Invalid stock quantity |
| SALE_NOT_FOUND | Sale unavailable |
| LISTING_NOT_FOUND | Surplus listing unavailable |
| REQUEST_NOT_FOUND | Surplus request unavailable |
| INVALID_STATUS_TRANSITION | Invalid workflow transition |
| DATABASE_UNAVAILABLE | Database connection failure |
| INTERNAL_ERROR | Unexpected server error |

DATABASE_UNAVAILABLE is implemented in Module 1.

Other error codes are proposed and must be implemented
in their corresponding modules.

## 14. Authentication and Authorization Rules

All future business endpoints must:

- Require a valid Supabase access token.
- Verify token signature and claims.
- Derive identity from the verified token.
- Resolve the associated retailer.
- Enforce retailer-specific access.
- Reject unauthorized resource access.
- Avoid exposing sensitive internal information.

Marketplace discovery is an intentional cross-retailer
feature but must expose only authorized listing information.

CORS configuration is not a substitute for authentication.

## 15. Data Format Conventions

- Resource identifiers: UUID strings.
- Dates: ISO 8601 YYYY-MM-DD.
- Timestamps: ISO 8601 with timezone.
- Currency: INR.
- Monetary storage: PostgreSQL numeric/decimal.
- Stock quantities: Validated according to product units.
- JSON property naming: snake_case.
- Optional values: Explicitly nullable where appropriate.

Monetary JSON serialization and rounding rules must be
standardized before implementing financial calculations.

## 16. Frontend API Client

File:

frontend/src/lib/api.ts

Implemented interfaces and functions:

- ApiResponse<T>
- ApiError
- BackendHealth
- DatabaseHealth
- apiRequest<T>()
- getBackendHealth()
- getDatabaseHealth()

Configuration:

NEXT_PUBLIC_API_URL

Current behavior:

- Centralized API base URL.
- JSON response handling.
- HTTP error handling.
- Default 30-second request timeout.
- No request caching.
- Support for caller-supplied request options.

Future improvements:

- Authentication token integration.
- Runtime response validation.
- Standardized validation error handling.
- Typed business API functions.
- TanStack Query integration.

## 17. API Contract Change Rules

- Do not rename approved endpoints without approval.
- Update frontend and backend together.
- Document request and response schema changes.
- Update relevant automated tests.
- Preserve compatibility with completed modules.
- Keep OpenAPI documentation consistent.
- Clearly distinguish implemented endpoints from planned ones.

## 18. Current Verification Status

Verified during Module 1:

- GET /
- GET /health
- GET /health/db
- GET /docs
- GET /redoc
- GET /openapi.json
- Allowed-origin CORS handling
- Disallowed-origin CORS handling
- Unknown endpoint handling
- Database outage handling
- Frontend API connectivity
- Offline detection and recovery

Backend automated tests: 10 passed.

All business endpoints under /api/v1 remain planned
until implemented and verified in their respective modules.

---

StockRescue AI
Rescue stock. Grow smarter.