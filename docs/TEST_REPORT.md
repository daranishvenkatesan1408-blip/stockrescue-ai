# StockRescue AI — Test Report

## 1. Report Information

- Project: StockRescue AI — Rack It Up 2026.
- Application version: 0.1.0.
- Updated: 12 December 2026.
- Scope: historical Module 1 foundation tests plus Module 2 local tests.
- Current assessment: local Module 2 functionality verified; latest complete
  backend regression 39/40, isolated retry passed. Production deployment and nine live functional checks confirmed by developer.

The following Sections 2–8 preserve the original Module 1 test evidence from
11–12 December 2026. They are historical, not the current Module 2 status.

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
No assertion was removed or skipped. Do not claim a newly clean full-suite pass.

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
verification of every API or deployment setting. The final documentation-only
commit remains to be applied. Database password rotation and reliability and
security limitations remain open. Use synthetic data only.

## 15. Future Module Testing Requirements

### Module 3 — Inventory

- Product creation and editing.
- Duplicate SKU prevention.
- Inventory batch management.
- Stock adjustment validation.
- Negative quantity prevention.
- Retailer ownership enforcement.

### Module 4 — Sales

- Successful sales recording.
- FEFO batch allocation.
- Expired inventory rejection.
- Overselling prevention.
- Atomic transaction rollback.
- Concurrent stock update protection.

### Module 5 — Intelligence

- Demand forecasting.
- Insufficient history fallback.
- Expiry risk classification.
- Discount margin protection.
- Restocking recommendations.
- Explainable recommendation output.

### Module 6 — Surplus Marketplace

- Listing creation.
- Matching functionality.
- Request validation.
- Authorized status transitions.
- Expired stock prevention.
- Duplicate transfer prevention.
- Atomic stock transfer.

### Module 7 — Dashboard and Analytics

- Actual revenue calculations.
- Inventory analytics.
- Sales trend calculations.
- Empty states.
- Date filtering.
- Responsive layouts.

### Module 8 — Final Testing

- Full regression test suite.
- Authentication and authorization review.
- Database security review.
- Production deployment testing.
- Performance and accessibility review.

## 16. Assessment and Next Action

Module 2 is functionally complete based on local testing and developer-confirmed
production deployment and nine live functional checks. Earlier full test suite
passed 40/40; latest full suite passed 39/40 and its isolated failure passed on
retry. Root cause remains open. No claim of fully secured production readiness
is made. Apply and push the final documentation-only closure update, and start
Module 3 in a separate new chat.
