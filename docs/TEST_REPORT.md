# StockRescue AI — Test Report

## 1. Report Information

- Project: StockRescue AI — Rack It Up 2026.
- Application version: 0.1.0.
- Updated: December 13, 2026.
- Scope: historical Modules 1–3 plus locally verified Module 4 sales, recommendation and dashboard tests.
- Current assessment: Module 3 deployed, developer-confirmed. Module 4 full regression after sales: 52 passed; combined focused sales/dashboard: 14 passed. Frontend TypeScript and build pass; initial lint text fix applied, clean rerun verified. Production Module 4 unverified.

Sections 2–16 preserve historical evidence. Historical pre-Module-4 failures are not the latest result.

## 2. Testing Objectives

- Verify frontend functionality.
- Verify backend API availability.
- Verify actual cloud database connectivity.
- Verify database migration management.
- Verify frontend-backend communication.
- Verify service failure handling and recovery.
- Verify production build compatibility.
- Verify environment configuration protection.

## 3. Test Environment

| Component | Version / Configuration |
|---|---|
| Operating System | Windows 11 |
| Node.js | 24.12.0 |
| npm | 11.6.2 |
| Python | 3.11.9 |
| Next.js | 16.5.1 |
| React | 19.3.1 |
| FastAPI | 0.167.0 |
| SQLAlchemy | 2.1.10 |
| Alembic | 1.20.1 |
| PostgreSQL | 17.12 |
| Pytest | 9.2.0 |
| Database Provider | Supabase |
| Database Region | Sydney |
| Frontend URL | http://localhost:3000 |
| Backend URL | http://127.0.0.1:8000 |

## 4. Automated Backend Test Results

Test file:

backend/tests/test_health.py

Execution command from the backend directory:

```powershell
python -m pytest tests/ -v
```

### Test Summary

| Metric | Result |
|---|---:|
| Total Tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Warnings | 1 |
| Pass Rate | 100% |
| Execution Time | 8.48 seconds |

### Detailed Results

| Test ID | Test Case | Expected Result | Actual Result |
|---|---|---|---|
| BE-001 | Root endpoint | HTTP 200 | PASS |
| BE-002 | Backend health endpoint | HTTP 200 | PASS |
| BE-003 | Swagger documentation | HTTP 200 | PASS |
| BE-004 | ReDoc documentation | HTTP 200 | PASS |
| BE-005 | OpenAPI schema | Valid API schema | PASS |
| BE-006 | Allowed CORS origin | Request accepted | PASS |
| BE-007 | Disallowed CORS origin | Request rejected | PASS |
| BE-008 | Unknown endpoint | HTTP 404 | PASS |
| BE-009 | Database health connected | HTTP 200 | PASS |
| BE-010 | Database unavailable | HTTP 503 | PASS |

### Database Failure Simulation

The database failure test uses unittest.mock to simulate
a SQLAlchemy OperationalError.

Verified behavior:

- HTTP 503 returned.
- DATABASE_UNAVAILABLE error code returned.
- Generic user-facing error message returned.
- Simulated internal exception details not exposed.

The actual cloud database was not disconnected for this test.

The successful database health test uses the actual
Supabase PostgreSQL connection.

## 5. Database Connectivity Testing

### Test Results

| Test ID | Test Case | Result |
|---|---|---|
| DB-001 | Environment configuration loaded | PASS |
| DB-002 | Database connection URL parsing | PASS |
| DB-003 | Pooler hostname resolution | PASS |
| DB-004 | TCP port 5432 connectivity | PASS |
| DB-005 | Database password authentication | PASS |
| DB-006 | SELECT 1 query | PASS |
| DB-007 | PostgreSQL version query | PASS |
| DB-008 | SQLAlchemy session query | PASS |
| DB-009 | Alembic database connectivity | PASS |
| DB-010 | Baseline migration application | PASS |
| DB-011 | Migration revision verification | PASS |

### Verified Database Connection Output

```text
Connecting to Supabase PostgreSQL...
Database connection: SUCCESS
Connection test: 1
Database name: postgres
PostgreSQL version: 17.12
```

### SQLAlchemy Session Verification

```text
Database session test: 1
```

### Alembic Migration Verification

```text
1ae221edc41c (head)
Database migration version: 1ae221edc41c
```

Migration file:

backend/alembic/versions/1ae221edc41c_initialize_database_foundation.py

The baseline migration initializes migration tracking only.

At the Module 1 test date, business database tables had not been created.

## 6. Frontend Testing

### Code Quality and Production Build

Commands executed from the frontend directory:

```powershell
npx eslint .
npx tsc --noEmit
npm run build
```

| Test ID | Test Case | Result |
|---|---|---|
| FE-001 | ESLint verification | PASS |
| FE-002 | TypeScript verification | PASS |
| FE-003 | Production compilation | PASS |
| FE-004 | Static page generation | PASS |
| FE-005 | Home page rendering | PASS |
| FE-006 | About page rendering | PASS |
| FE-007 | Logo rendering | PASS |
| FE-008 | Favicon configuration | PASS |
| FE-009 | Aurora gradient rendering | PASS |
| FE-010 | Glass card rendering | PASS |
| FE-011 | Entrance animation | User confirmed |
| FE-012 | System Status page rendering | PASS |
| FE-013 | Back to Home navigation | Pending explicit verification |
| FE-014 | Comprehensive mobile testing | Pending |
| FE-015 | Accessibility audit | Pending |

### Production Build Output

```text
Next.js 16.5.1 (Turbopack)

Compiled successfully in 4.8s
Finished TypeScript in 6.6s
Generating static pages (6/6)

Route (app)
/
 /_not-found
 /about
 /icon.svg
 /status
```

All listed routes were statically prerendered.

## 7. Integration Testing

Verified communication chain:

Next.js Frontend
    -> FastAPI Backend
    -> SQLAlchemy
    -> Supabase PostgreSQL

### Integration Results

| Test ID | Test Case | Result |
|---|---|---|
| INT-001 | Frontend API configuration | PASS |
| INT-002 | Frontend to backend request | PASS |
| INT-003 | Backend to database request | PASS |
| INT-004 | Backend online status | PASS |
| INT-005 | Database connected status | PASS |
| INT-006 | Manual refresh functionality | PASS |
| INT-007 | Backend offline detection | PASS |
| INT-008 | Unavailable status display | PASS |
| INT-009 | Backend restart recovery | PASS |
| INT-010 | Database connectivity recovery | PASS |
| INT-011 | Last checked timestamp update | PASS |

Integration results were verified using browser screenshots
and local application testing.

## 8. System Status Test Scenarios

### Scenario 1: Normal Operation

Preconditions:

- Frontend running.
- Backend running.
- Supabase database reachable.

Expected:

- Backend API: Online.
- Cloud Database: Connected.
- Last checked timestamp displayed.

Result: PASS.

### Scenario 2: Backend Unavailable

Procedure:

1. Stop the Uvicorn backend server.
2. Keep the frontend running.
3. Click Refresh on the System Status page.

Expected:

- Backend API: Unavailable.
- Cloud Database: Unavailable.
- Frontend remains functional.

Result: PASS.

Limitation:

When the backend is unavailable, the frontend cannot
independently determine the actual database status.

### Scenario 3: Service Recovery

Procedure:

1. Restart the Uvicorn backend server.
2. Click Refresh on the System Status page.

Expected:

- Backend API returns to Online.
- Cloud Database returns to Connected.
- Last checked timestamp updates.

Result: PASS.

## 9. Module 2 — Automated Backend Testing

Commands (from backend directory, activated .venv):

```powershell
python -m scripts.test_db_connection
python -m pytest tests/test_authentication.py -v
python -m pytest tests/test_retailers.py -v
python -m pytest -q
```

| Suite | Cases | Coverage |
|---|---:|---|
| scripts/test_db_connection.py | 1 | Actual PostgreSQL connectivity, assertion on failure |
| tests/test_health.py | 10 | Foundation, CORS, health and docs |
| tests/test_authentication.py | 11 | Signed tokens and authentication error handling |
| tests/test_retailers.py | 18 | Real DB CRUD, validation and user isolation |
| Total | 40 | Full backend suite |

| Run | Result | Time |
|---|---|---|
| Existing suite after JWT changes and DB assertion correction | 22 passed, 1 warning | 17.02 s |
| Retailer integration suite | 18 passed, 1 warning | 42.27 s |
| Earlier full suite | 40 passed, 1 warning | 62.76 s |
| Latest full suite | 39 passed, 1 failed, 1 warning | 7752.16 s (2:09:12) |
| Isolated failed-test retry | 1 passed, 1 warning | 10.44 s |

Latest failed test: test_null_update_rejected. During prerequisite retailer
profile creation POST returned 503 DATABASE_UNAVAILABLE rather than 201.
The validation assertion was not reached. The same test passed on retry:

```powershell
python -m pytest tests/test_retailers.py::test_null_update_rejected -v -s
```

Root cause not confirmed; intermittent DB/network/transaction issue is possible.
No assertion was removed or skipped. At the Module 2 checkpoint no fresh clean full-suite pass had been recorded; Module 4 later reported 52 passes (see section 17).

JWT tests: test valid signed token, missing/invalid/expired token, wrong issuer
or audience, invalid signature, invalid UUID, anonymous user, invalid role,
and authentication-unavailable response. Temporary EC keys and mocked JWKS
are used; real Supabase JWTs were verified in manual tests.

Retailer tests use a real PostgreSQL connection, dependency-overridden identities,
savepoints and outer rollback. They cover:
- create and retrieve existing/missing profile; duplicate create; update and
  missing-profile update;
- invalid phone, pincode, owner, store and city (five parameterized cases);
- invalid update preserves original data; empty and null updates rejected;
- two-user isolation; create and update identity spoofing; email spoofing.

Test-record cleanup: developer confirmed zero leftovers for the two automated
test email addresses. Temporary manual demo accounts are intentionally retained.

## 10. Module 2 — Manual API Results

| Check | Expected / observed | Result |
|---|---|---|
| Missing token | 401 AUTHENTICATION_REQUIRED | Developer confirmed |
| Invalid token | 401 INVALID_ACCESS_TOKEN | Passed |
| Real Supabase login and access token | Valid token, 404 profile missing | Passed |
| Profile create | 201, UUID and verified account identity | Passed |
| Retrieve own profile | 200, same ID | Passed |
| PATCH and subsequent GET | 200, persisted changes | Passed |
| Duplicate profile | 409 RETAILER_ALREADY_EXISTS | Passed |
| Invalid phone and pincode | 422 VALIDATION_ERROR, field details | Passed |
| Cross-user isolation | User 2 missing profile 404; own profiles distinct; user 1 unchanged | Passed |
| Identity spoofing | 422 extra body.user_id rejected | Passed |

All ten checks passed locally using synthetic accounts and actual Supabase
authentication/database. UUIDs, tokens and passwords are deliberately omitted.

## 11. Module 2 — Database and Security Verification

- Current migration: c78f0ffcc79b (head), following 1ae221edc41c.
- Retailer table structure, unique user ID, checks and timestamp verified.
- RLS enabled on retailers; anon, authenticated and service_role SELECT and
  INSERT/UPDATE/DELETE denied for retailers and alembic_version.
- Database connection script now asserts success under pytest, removing
  PytestReturnNotNoneWarning.
- Invalid JWT rejected; ES256/P-256 JWKS endpoint reachable.
- CORS and database outage simulation passed within foundation and full suite.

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

## 12. Module 2 — Frontend and End-to-End Testing

| Check | Status |
|---|---|
| Signup/login UI and validation | Developer confirmed local tests |
| Real login | Developer confirmed |
| Verification-error callback without code | Observed |
| Verification email delivery | Developer confirmed |
| Successful signup/session and browser onboarding | Developer confirmed; database profile present |
| Incognito protected routes | Developer confirmed |
| Dashboard own-profile details | Observed |
| Refresh/session, repeated onboarding redirect, sign-out, relogin, mobile dashboard | Developer confirmed seven dashboard checks |
| Guest/authenticated public navbar and mobile links | Developer confirmed eight checks |
| TypeScript compilation | Passed |
| ESLint | Passed |
| Production build | Passed |
| Static page generation | 12/12 |

Production build: Next.js 16.5.1 (Turbopack), compiled 5.5 s, TypeScript 5.9 s.
Public routes /, /about, /status, /login, /signup and
/auth/verification-error are static. /auth/callback, /dashboard and /onboarding
are dynamic. Proxy compiled. No independent comprehensive accessibility audit,
or session-revocation test has been completed; nine production browser checks were developer-confirmed.

## 13. Resolved Defects and Known Warnings

- Module 1: dependency conflicts, shadcn setup, entrance flash, prerendering date,
  import and environment problems, database authentication and working directory
  corrected as documented in the foundation progress history.
- Module 2 empty security module fixed and verified.
- Backend script returning bool to pytest fixed with assertion.
- Dashboard 404 during staged development resolved after dashboard created.
- Date.now prerendering issue addressed by disabling cacheComponents and removing
  partialPrefetching; production build passed.
- Direct Python script import error fixed by module invocation.
- Starlette TestClient httpx deprecation warning remains (one warning).
- ESLint 9 retained for dependency compatibility.
- Intermittent 503 and very long regression duration remain reliability concerns.
- Swagger non-success response schemas, error recovery, resend UI, full mobile
  accessibility audit and final security review remain open.

## 14. Production Deployment Testing

Module 1 production tests confirmed by developer on 12 December 2026:
homepage, About, Status, backend health, database health and Swagger. Production
CORS configured. Module 2 Git push and Render/Vercel redeployment were subsequently confirmed by the developer.

Current application URLs:
- https://stockrescue-ai.vercel.app/
- https://stockrescue-ai-backend.onrender.com/

Module 2 production functional verification, 12 December 2026
(developer-confirmed in response to the nine-check checklist):

| Check | Result |
|---|---|
| Home and About pages load | Confirmed passed |
| System Status shows backend online and database connected | Confirmed passed |
| Incognito dashboard access redirects to login | Confirmed passed |
| Existing test retailer login | Confirmed passed |
| Actual retailer information on dashboard | Confirmed passed |
| Refresh preserves session | Confirmed passed |
| New account registration and email verification | Confirmed passed |
| New retailer onboarding saves business details | Confirmed passed |
| Sign out and protected-route blocking | Confirmed passed |

Total: 9/9 developer-confirmed. Deployment success and prior Git push confirmed;
exact commit hash and deployment logs were not provided. This is not independent
verification of every API or deployment setting. Final Module 2 documentation commit e40e870 confirmed at Module 3 entry. Database password rotation and reliability and
security limitations remain open. Use synthetic data only.

## 15. Module 3 — Database and Backend Verification

Migration upgrade c78f0ffcc79b → e1be387f738d confirmed; alembic current
returned e1be387f738d (head). Alembic check returned no new upgrade operations.
All four models registered. For products, inventory_batches and stock_movements:
RLS enabled; anon, authenticated and service_role had no tested table
privileges; current backend user had SELECT, INSERT and UPDATE privileges.
This checks configured privileges, not a comprehensive security audit.

Command (backend, activated virtual environment):

```powershell
python -m compileall -q app tests/test_inventory.py
python -m pytest tests/test_inventory.py -v --tb=short
```

| Test | Result |
|---|---|
| test_inventory_requires_authentication | Passed |
| test_product_management | Passed |
| test_expiry_and_stock_management | Passed |
| test_batch_validation | Passed |

**4 passed, 1 warning in 73.52 seconds.** Warning: existing Starlette TestClient
httpx deprecation. No dependency change. Integration tests use real PostgreSQL,
synthetic retailers, identity dependency overrides and outer rollback with
savepoints. Coverage includes duplicate SKU per retailer, cross-retailer
isolation, safe archive, expiry states, invalid dates and quantities,
movement history, negative stock rejection and forbidden quantity PATCH.
Concurrent requests were not independently stress-tested, and these tests
do not re-verify real Supabase JWTs for each simulated user. No new full
regression was run.

## 16. Module 3 — Frontend and Local UI

Developer terminal result:
- npx tsc --noEmit: passed.
- npm run lint: passed.
- npm run build: passed (Next.js 16.5.1, Turbopack).
- Compiled in 3.6 s, TypeScript 5.9 s, 13/13 static-page generation tasks
  completed; /dashboard/inventory dynamic; existing Proxy compiled.
- git diff --check: no whitespace error reported; LF-to-CRLF notices only.

| UI check | Evidence |
|---|---|
| Protected inventory loaded from dashboard | Screenshot: inventory workspace |
| Add Test Milk product | Screenshot: saved successfully, SKU MILK-001, price ₹30, stock 0 |
| Receive BATCH-001 | Screenshot: 4 packets, cost ₹20, expiry Dec 15, 3-day countdown |
| Near-expiry and low-stock | Screenshot: 1 near-expiry product, 1 low-stock product |
| Product and batch edit | Screenshots: price ₹35, cost ₹22 |
| Stock adjustment and history | Screenshot: RECEIPT +4, ADJUSTMENT -4, zero stock |
| Archive guard | Screenshot: archive disabled when product displayed 5 units |
| Active-products filter after archive | Screenshot: 0 matching active products; archived-filter readback pending |
| Search/filter combinations | Implemented; explicit complete manual confirmation pending |
| Responsive and accessibility coverage | Responsive layout implemented; full audit pending |

The screenshots are local synthetic-data functional evidence. Module 3 production closure was subsequently developer-confirmed at Module 4 entry (commit 78ee573; live Swagger inventory routes, database connectivity, unauthorized 401, protected route redirect, authenticated inventory, archived history, product and batch creation and persistence). No independent security audit.

## 17. Module 4 — Verified Local Results

### Database and backend (December 13)

| Check | Observed result |
|---|---|
| Sales migration | e1be387f738d → f4a8c2d19b70 applied successfully |
| Current/head | Both f4a8c2d19b70 |
| Alembic check | No new upgrade operations detected |
| Focused sales tests | 8 passed in 1.02 s |
| Complete backend (after sales) | 52 passed, 1 existing Starlette TestClient deprecation warning, 135.66 s |
| Focused sales + dashboard (after dashboard) | 14 passed in 1.21 s; includes 8 previous sales cases + 6 dashboard cases |
| OpenAPI | /api/v1/sales and /api/v1/dashboard/summary registered |

New tests use isolated SQLite fixtures, not the production database. Coverage: FEFO multi-batch sale and profit, expired stock exclusion, insufficient eligible stock rejected without writes, retailer isolation, actual price and historical name/price snapshots, invalid quantities (four cases); dashboard stock/discount, sales forecast/restock, empty and isolated dashboards, discount floor, older sale exclusion and first-day window inclusion. SQLite does not verify PostgreSQL row lock behavior. No fresh complete suite after the six dashboard tests or concurrent stress test. Read-only SQL verification: RLS enabled; anon, authenticated and service_role each had SELECT, INSERT, UPDATE and DELETE False. This is configured-permission evidence, not a comprehensive security audit.

### Frontend and browser

- npx tsc --noEmit passed; Next.js 16.5.1 production build passed (3.8 s compilation, 6.3 s TypeScript, 14/14 generation tasks); /dashboard/sales dynamic.
- Initial ESLint error: react/no-unescaped-entities in Today's sales heading. Corrected text to Sales today; npm run lint passed without errors or warnings.
- Development warning: smooth scrolling on html; not a functional blocker.

| Local functional check | Evidence |
|---|---|
| Dashboard data | Screenshot: active products 1, available units 4, cost ₹48; initially zero sales |
| Actual sale | Developer logs: POST /dashboard/sales 200; recordSale quantity 1, dashboard displays persisted sale |
| Stock decrement | Available 4 → 3, batch quantity 3; expiry alert one day remaining |
| Historical financial values | Sale history: Test Curd, qty 1, unit ₹10, revenue ₹10, batch total cost ₹12, gross profit −₹2 |
| Restock | Available 3, reorder 3, seven-day estimate 1; suggested addition 3 |
| Discount protection | Initial no eligible discount; after listed price set to ₹20, near-expiry batch shows 30% off, ₹14 advisory price, batch cost ₹12 |
| Navigation/data reads | Dashboard, sales and inventory GET 200; inventory update POST 200 |
| Demand | Demand panel and calculated seven-day estimate appear; backend focused tests verify formulas |
| Production | Not yet verified for Module 4 |

Screenshot evidence uses synthetic business data; redact actual account email/identifiers in submission recordings. No independent full mobile/accessibility or production audit.

## 18. Assessment and Next Action

Module 3 is production-verified by developer confirmation. Module 4 local sales and dashboard functions are evidenced; post-fix ESLint and actual sales RLS/grants passed; remaining: review staged files, push to GitHub, smoke-test Render/Vercel (health, Swagger sales/dashboard, unauthenticated 401, protected page, authenticated synthetic sale/dashboard), record observed results and obtain developer acceptance.

Module 5: final targeted/full regression as time permits, mobile/responsive and security/configuration review, verify public repo, official max-ten-slide deck and max-three-minute demonstration, final submission. Database password rotation remains open. Use synthetic data only. No comprehensive security audit claimed.
