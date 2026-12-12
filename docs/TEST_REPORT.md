# StockRescue AI — Test Report

## 1. Report Information

- Project: StockRescue AI
- Hackathon: Rack It Up 2026
- Module: Module 1 — Project Foundation
- Test Date: December 11, 2026
- Application Version: 0.1.0
- Test Environment: Local Development
- Current Result: Local Foundation Tests Passed
- Production Verification: Pending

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

Business database tables have not been created yet.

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

## 9. Environment and Security Verification

| Test ID | Test Case | Result |
|---|---|---|
| SEC-001 | Backend environment variables loaded | PASS |
| SEC-002 | Frontend environment variables loaded | PASS |
| SEC-003 | Supabase publishable key format | PASS |
| SEC-004 | Private backend environment ignored | PASS |
| SEC-005 | Private frontend environment ignored | PASS |
| SEC-006 | Environment templates available for Git | PASS |
| SEC-007 | Allowed CORS origin | PASS |
| SEC-008 | Disallowed CORS origin | PASS |
| SEC-009 | Generic database error response | PASS |
| SEC-010 | Final staged-file secret inspection | Pending |
| SEC-011 | JWT signature and claims verification | Not implemented |
| SEC-012 | Retailer-specific data isolation | Not implemented |
| SEC-013 | Business table security policies | Not implemented |
| SEC-014 | Production CORS configuration | Pending |

Module 1 security verification covers foundation
configuration only.

The application must not be considered fully secured
until authentication, authorization, and business data
protection have been implemented and tested.

## 10. Resolved Defects

| Defect | Description | Resolution | Status |
|---|---|---|---|
| DEF-001 | ESLint dependency conflict | Pinned compatible ESLint version | Resolved |
| DEF-002 | shadcn initialization failure | Verified and cleared temporary npm cache | Resolved |
| DEF-003 | Homepage flash before entrance animation | Added pre-hydration visibility control | User confirmed |
| DEF-004 | Static production build error | Removed dynamic copyright date | Resolved |
| DEF-005 | FastAPI application import error | Created missing main.py file | Resolved |
| DEF-006 | Empty backend environment values | Updated correct .env file | Resolved |
| DEF-007 | PostgreSQL authentication failure | Reset database password and updated configuration | Resolved |
| DEF-008 | Pytest working directory error | Executed tests from backend directory | Resolved |

## 11. Known Warnings

### Starlette TestClient Deprecation Warning

Observed warning:

Using httpx with starlette.testclient is deprecated;
install httpx2 instead.

Impact:

- All ten automated backend tests passed.
- No observed functionality failure.
- Future dependency compatibility risk.

Action:

Review compatible testing dependencies during Module 8.

Status: Open, non-blocking.

### ESLint Compatibility

ESLint 9.39.5 is retained because of the observed
dependency compatibility conflict.

Impact:

- Current lint verification passes.
- Future maintenance and upgrade review required.

Status: Open, non-blocking.

## 12. Outstanding Local Verification

- Explicit Back to Home navigation confirmation.
- System Status navigation link integration.
- Check for accidental root-level test files.
- Comprehensive mobile interface testing.
- Accessibility audit.
- Final staged-file secret inspection.

## 13. Production Deployment Testing

Status: Pending.

| Test ID | Test Case | Status |
|---|---|---|
| DEP-001 | Public GitHub repository | Pending |
| DEP-002 | Initial commit and push | Pending |
| DEP-003 | Render backend deployment | Pending |
| DEP-004 | Vercel frontend deployment | Pending |
| DEP-005 | Production environment configuration | Pending |
| DEP-006 | Production backend health | Pending |
| DEP-007 | Production database health | Pending |
| DEP-008 | Production CORS | Pending |
| DEP-009 | Public frontend connectivity | Pending |
| DEP-010 | Public application accessibility | Pending |

Production results and deployment URLs must be added
after actual verification.

## 14. Future Module Testing Requirements

### Module 2 — Authentication

- Registration and login.
- Logout and session persistence.
- Valid and invalid JWT handling.
- Expired token rejection.
- Retailer profile creation.
- Duplicate profile prevention.
- Protected routes.
- Cross-retailer access prevention.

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

## 15. Final Local Test Assessment

Automated backend tests:

10 passed, 0 failed, 1 warning.

Frontend:

Lint, TypeScript, and production build passed.

Database:

Actual cloud connectivity and baseline migration verified.

Integration:

Frontend-backend-database communication verified.
Offline detection and recovery verified.

Overall assessment:

The local project foundation is operational.

Module 1 is not yet complete because documentation,
repository publication, deployment, and final public
verification remain pending.

Business functionality and authentication will be
implemented and tested in subsequent modules.

---

StockRescue AI
Rescue stock. Grow smarter.
## Module 1 - Production Test Report

Date: 12 December 2026.

- Backend pytest: 10 passed.
- ESLint, TypeScript and production build: passed.
- Homepage: passed.
- About page: passed.
- System Status: passed.
- Backend health: passed.
- Database health: passed.
- Swagger documentation: passed.

Production results based on developer confirmation. Free-tier cold starts and database password rotation remain outstanding concerns.
