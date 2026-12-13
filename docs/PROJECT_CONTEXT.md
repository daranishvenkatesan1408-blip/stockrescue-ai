# StockRescue AI — Master Project Context

## 1. Project Identity

- Project Name: StockRescue AI
- Tagline: Rescue stock. Grow smarter.
- Hackathon: Rack It Up 2026
- Theme: Local Business & Commerce
- Target Users: Small and medium local retailers
- Project Type: AI-assisted retail inventory management platform
- Development Status: Module 4 — locally functionally verified; production deployment pending; security exception open

## 2. Problem Statement

Small retailers often struggle with:

- Expiring and expired inventory.
- Overstocking and unnecessary inventory waste.
- Unpredictable customer demand.
- Stock shortages.
- Poor inventory visibility.
- Manual sales tracking.
- Ineffective discount decisions.
- Difficulty selling surplus inventory.

These problems contribute to financial losses, product waste,
and inefficient business operations.

## 3. Proposed Solution

StockRescue AI helps local retailers track stock, identify expiry risks and
make better stock decisions. The approved lean MVP includes real retailer
authentication, product/batch inventory, basic sales, explainable smart
recommendations and a basic real-data dashboard.

## 4. Project Objectives

- Reduce avoidable inventory waste through expiry visibility.
- Prevent negative stock and unauthorized retailer access.
- Record actual sales and provide actionable recommendations.
- Deliver a simple responsive and reliable deployed MVP.

## 5. Core Features

### 5.1 Implemented — Modules 1–3

- Real Supabase email/password signup, login, verification and logout.
- Retailer profile onboarding and protected dashboard.
- Product add, view, search, edit and safe archival; retailer-scoped unique SKU.
- Batch receipt and editing; optional expiry date for non-perishables.
- Atomic signed stock adjustments with reason and recorded movements.
- IST-based expiry statuses: expired before today; near expiry through 7 days
  inclusive; safe stock beyond window and non-perishables; zero-quantity batch
  is EMPTY. Available stock excludes expired stock. Low stock when available
  quantity <= reorder level.
- Responsive protected /dashboard/inventory, real stock summaries, filters,
  forms and batch movement history. Local evidence is recorded in TEST_REPORT.md.

### 5.2 Module 4 — Implemented Scope

- Actual retailer-owned single-product sales with optional actual unit price, defaulting to listed price.
- Product-first row locking; FEFO eligible batch allocation; reject expired stock and insufficient quantity.
- Sale financial snapshots (quantity, unit price, total revenue/cost, product name/SKU); atomic negative SALE stock movements referencing sale ID.
- Explainable cost-protected discounts for next eligible FEFO batch; user manually enters suggested sale price.
- Seven-day observed-sales baseline and reorder recommendations; no trained ML.
- Real dashboard metrics for today and last seven days, expiry and recommendation lists, recent sales and latest 100 sale history.
- Local functional verification passed; final lint passed and production deployment remains pending.

### 5.3 Removed / Deferred Scope

Surplus marketplace and advanced analytics are removed from the hackathon
MVP. Online payments, logistics, enterprise ERP and native apps are excluded.
No dummy features or fabricated analytics.

## 6. Approved Technology Stack

### Frontend

- Next.js App Router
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
- SQLAlchemy
- Alembic
- Pydantic
- Psycopg
- PyJWT
- Pytest

### Database and Authentication

- Supabase PostgreSQL
- Supabase Authentication
- JWT-based backend authentication
- Retailer-specific data isolation

### Intelligence Layer

- Rule-based, explainable recommendations and seven-day sales baseline implemented without new ML dependencies.
- Advanced ML forecasting, marketplace and advanced analytics are not implemented.

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: Supabase
- Version Control: Git and GitHub
- Development Environment: Visual Studio Code

Modules 1–3 deployment and live checks are developer-confirmed; Module 4 local implementation and deployment verification pending.

## 7. System Architecture

StockRescue AI follows a modular monolith architecture.

Frontend:
Next.js responsive web application.

Backend:
FastAPI REST API with separate business modules.

Database:
Supabase PostgreSQL accessed through SQLAlchemy.

Authentication:
Supabase Auth with backend JWT verification.

Intelligence:
Forecasting and recommendation services integrated into
the backend.

Business API prefix:
/api/v1

Health endpoints:
/health
/health/db

## 8. Approved UI Design System

Design Theme: Soft Aurora Glass UI

The interface must feel premium, aesthetic, colorful,
professional, responsive, and user-friendly.

### Color Palette

| Color | Hex Code |
|---|---|
| Soft Lavender | #C4B5FD |
| Sky Blue | #BFDBFE |
| Soft Peach | #FED7D7 |
| Royal Indigo | #4F46E5 |
| Pearl Lavender | #F5F3FF |
| Midnight Indigo | #1E1B4B |

### Design Principles

- Aurora mesh gradient backgrounds.
- Frosted glass cards.
- Rounded components.
- Subtle shadows.
- Clean typography.
- Plus Jakarta Sans font.
- Consistent Lucide icons.
- Bento-style dashboard layouts.
- Responsive mobile and desktop layouts.
- Accessible controls and readable text.
- Loading, empty, success, and error states.
- Functional confirmation dialogs and notifications.

### Animation Principles

- Short entrance logo animation.
- Entrance animation approximately 1.5 seconds.
- Avoid repeating the animation during page navigation.
- Gentle background movement.
- Subtle fade and slide transitions.
- Smooth hover effects.
- Respect reduced-motion preferences.
- Avoid excessive decorative animations.

### Branding

Logo:
Minimal package box with a checkmark using an
indigo-lavender gradient.

Tagline:
Rescue stock. Grow smarter.

## 9. Application Pages

### Public Pages

- Home
- About
- Features section
- How It Works section
- Login
- Registration / Get Started
- System Status

### Authenticated Pages

- /onboarding (implemented)
- /dashboard (real retailer profile, analytics and recommendations)
- /dashboard/inventory (deployed, verified)
- /dashboard/sales (sales recording and history; locally verified)

Only implemented functionality should be presented as available to users.

## 10. About Page Requirements

The About page must clearly explain:

- What StockRescue AI is.
- The project mission and vision.
- Problems faced by retailers.
- How the platform solves these problems.
- Core platform features.
- How to use the platform.
- Target users.
- How AI-assisted recommendations work.
- Privacy and sustainability principles.
- Frequently asked questions.
- A functional next-step call to action.

First-time users should understand the platform without
requiring external explanations.

## 11. Development Roadmap

| Module | Description | Status / priority |
|---|---|---|
| 0 | Project Planning | Completed |
| 1 | Project Foundation | Deployed; documented security exception open |
| 2 | Authentication & Retailer Onboarding | Deployed; 9/9 live checks developer-confirmed |
| 3 | Inventory Management & Expiry Tracking | Deployed and production-verified by developer |
| 4 | Basic Sales, Smart Recommendations & Dashboard | Implemented; local functional checks, lint and sales RLS/grants passed; deployment pending |
| 5 | Final Testing, Deployment, PPT, Demo Video & Submission | Pending; essential |

Approved six-module Lean MVP. Surplus marketplace, advanced analytics and trained ML are outside this MVP.
Deadline: December 13, 2026, 6 PM IST. Prioritize working deployment and submission over feature count.

## 12. Development Rules

### Mandatory Workflow

ONE CHAT = ONE MODULE.

- Develop each module in a separate ChatGPT conversation.
- Complete and verify the current module before proceeding.
- Never start the next module in the same conversation.
- Provide a complete continuation prompt after each module.
- Include verified progress, architecture, file paths,
  interfaces, commands, tests, decisions, and pending issues.
- Require explicit user confirmation before module completion.

### Coding Rules

- Provide exact file paths.
- Provide exact terminal commands.
- Provide complete code for new files.
- When modifying an existing file, provide its complete
  updated content rather than partial snippets.
- Explain where every file belongs.
- Group related complete files; use 3–5 major implementation steps per module.
- Wait for verification before continuing.
- Do not make major architecture changes without approval.
- Preserve compatibility with completed modules.

### Functional Rules

- No dummy functionality.
- No fake analytics or fabricated predictions.
- Every visible action must work.
- Use actual backend and database integration.
- Clearly distinguish planned features from implemented ones.
- Provide meaningful loading and error states.
- Validate user input.
- Test successful and unsuccessful operations.

### Security Rules

- Never commit private environment files.
- Never expose database passwords. An earlier exposure is a documented open security exception; rotate before real retailer data is introduced.
- Never expose Supabase secret or service-role keys.
- Use publishable keys only where appropriate.
- Verify authentication tokens on the backend.
- Enforce retailer-specific data access.
- Protect business operations against invalid requests.
- Use database transactions for critical stock operations.
- Prevent negative stock quantities and overselling.
- Never sell or transfer expired inventory.
- Avoid exposing internal exception details.

### Git Rules

- Use the main branch for the verified foundation.
- Write meaningful commit messages.
- Verify functionality before committing.
- Review staged files for secrets.
- Maintain a public GitHub repository for submission.
- Keep project documentation updated.

## 13. Hackathon Constraints

Working requirements from the project planning discussion:

- Development begins after December 11, 2026, 6:00 PM IST.
- Submission deadline: December 13, 2026, 6:00 PM IST.
- Fresh project code and commits within the event window.
- Public GitHub repository with README.
- Publicly accessible deployed application.
- Keep the deployed application available until December 20.
- Maximum three-minute demonstration video.
- Maximum ten-slide official presentation.
- Submit through the required Unstop submission process.

Judging priorities recorded during planning:

- Working deployed demonstration: 31.25%
- Impact: 25%
- Technical depth: 25%
- Presentation: 18.75%

The official hackathon guidelines must be checked again
before final submission. This document is not a substitute
for the official rules.

## 14. MVP Scope Control

Prioritize working inventory, safe basic sales, explainable recommendations and a basic actual-data dashboard. Surplus marketplace and advanced analytics are removed; advanced forecasting and restocking are optional.

Prioritize:

- A fully working application.
- Reliable database operations.
- Real authentication and data isolation.
- Explainable AI recommendations.
- Professional responsive UI.
- Reliable public deployment.
- Clear documentation and demonstration.

Avoid unnecessary features that threaten the submission
deadline.

Outside the initial MVP scope:

- Online payment processing.
- Complex logistics management.
- Enterprise ERP integration.
- Advanced deep-learning infrastructure.
- Native mobile applications.
- Unnecessary microservice architecture.

## 15. Current Implementation Status

Updated 13 December 2026 after local Module 4 functional testing and final lint/database permission verification.

- Modules 0–3 complete; Module 3 deployment and archived history confirmed by developer.
- Foundation commits: e56a462, 602941b, e37e8f0; Module 2: 3db2a3a and e40e870; Module 3: 78ee573, verified synchronized main/origin/main at Module 4 entry.
- Frontend: https://stockrescue-ai.vercel.app/; backend: https://stockrescue-ai-backend.onrender.com/.
- Migration chain: 1ae221edc41c → c78f0ffcc79b → e1be387f738d → f4a8c2d19b70 (head).
- Business tables: retailers, products, inventory_batches, stock_movements, sales.
- Reuse authenticated retailer guards and Next.js server actions; access tokens stay server-side. No new dependencies, Cache Components and partialPrefetching remain disabled.

### Verification

- Module 3 closure: commit 78ee573 on main, synchronized with origin/main at Module 4 entry; developer confirmed deployed inventory endpoints, archived history, product and batch creation, persisted data, protected route and unauthenticated API rejection.
- Module 4 sales migration: e1be387f738d → f4a8c2d19b70 (head); current and heads match, Alembic check reported no new upgrade operations. Sales table RLS enabled; SELECT, INSERT, UPDATE and DELETE all denied for anon, authenticated and service_role (read-only SQL verification).
- Sales tests: 8 passed in 1.02 s. Full backend regression after sales: 52 passed, 1 existing Starlette TestClient deprecation warning, 135.66 s.
- After adding dashboard: combined focused sales/dashboard tests 14 passed in 1.21 s (includes the same 8 sales tests and 6 new dashboard tests). No fresh full suite has been run after the dashboard additions.
- OpenAPI registration verified locally: /api/v1/sales and /api/v1/dashboard/summary.
- Frontend TypeScript and Next.js 16.5.1 production build passed (14/14 static-generation tasks; /dashboard/sales is dynamic). Initial ESLint failed on one unescaped apostrophe in the dashboard heading; text-only fix applied and npm run lint passed with no errors or warnings.
- Developer screenshots and logs confirm local dashboard, actual sale recording, Test Curd available stock 4 → 3, revenue ₹10, cost ₹12, gross profit −₹2, expiry alerts, restock suggestion of 3 units, and item price update to ₹20 yielding a 30% suggested discount (₹14; batch cost ₹12).
- Local server actions and dashboard/inventory/sales routes returned HTTP 200. No independent full concurrent PostgreSQL stress test, comprehensive security audit, or Module 4 production smoke verification is claimed.

### Outstanding security and production limitations

The earlier database password exposure remains an unresolved security exception. Use synthetic data only until the password is rotated, hosted/local configuration is updated, and connectivity is retested. Do not commit actual .env files, credentials or tokens. The sales migration enables RLS and revokes direct table privileges from PUBLIC, anon, authenticated and service_role; a read-only live query confirmed RLS enabled and all four tested table privileges denied for anon, authenticated and service_role. The privileged backend must enforce retailer ownership regardless of RLS. No comprehensive security audit or immediate JWT-revocation guarantee is claimed.
- Free-tier cold starts, Sydney database latency, Starlette deprecation warning and lack of full concurrent stress test remain known limitations.
- Sales supports single products only, not carts or refunds; only aggregate historical batch cost is stored. No per-batch unit-cost snapshot or idempotency key. If save outcome is uncertain, refresh and review sales history before retrying.
- Demand is a simple recent-sales baseline, not model training; dashboard financial KPIs are today/last seven days, not all-time.
- Profile edit UI, comprehensive mobile/accessibility audit and failure/recovery checks remain pending.
- Finish Module 4 staged review, Git push and Render/Vercel production smoke checks before Module 5 handoff.

## 16. Project Success Criteria

1. Register and securely access one's own retailer account.
2. Manage product and batch inventory with validated atomic stock changes.
3. Identify expired, near-expiry and low-stock products.
4. Record basic sales safely and see explainable recommendations.
5. See actual-data dashboard metrics.
6. Access a working public deployment and submit the required README,
   presentation and demonstration video.

All completed functionality must be tested and documented. The deadline is
December 13, 2026, 6 PM IST.

---

StockRescue AI — Rescue stock. Grow smarter.
