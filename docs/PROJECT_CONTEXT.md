# StockRescue AI — Master Project Context

## 1. Project Identity

- Project Name: StockRescue AI
- Tagline: Rescue stock. Grow smarter.
- Hackathon: Rack It Up 2026
- Theme: Local Business & Commerce
- Target Users: Small and medium local retailers
- Project Type: AI-assisted retail inventory management platform
- Development Status: Module 3 — Locally verified; deployment and smoke testing pending; security exception open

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

### 5.2 Module 4 — Planned Essential Scope

- Basic actual sales recording with atomic stock deductions and SALE movements.
- Prevent expired stock sales, overselling and cross-retailer access; allocate
  eligible stock consistently (FEFO where practical).
- Explainable smart discount/expiry-risk recommendations using actual data.
- Basic dashboard measures from real sales and inventory.
- Optional advanced demand forecasting or restocking only if enough time/data;
  disclose insufficient history.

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

- Planned explainable rule-based recommendations in Module 4.
- Advanced forecasting and restocking are optional; add dependencies only if needed.

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: Supabase
- Version Control: Git and GitHub
- Development Environment: Visual Studio Code

Module 1 deployment on these providers is verified by developer confirmation. Module 2 deployment and live authentication verification are developer-confirmed.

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
- /dashboard (implemented real retailer profile and inventory navigation)
- /dashboard/inventory (implemented locally)
- Basic sales, smart recommendations and dashboard enhancements (Module 4 planned)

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
| 1 | Project Foundation | Deployed and approved with documented security exception |
| 2 | Authentication & Retailer Onboarding | Deployed; 9/9 live checks developer-confirmed |
| 3 | Inventory Management & Expiry Tracking | Local implementation and focused tests verified; deployment verification pending |
| 4 | Basic Sales, Smart Recommendations & Dashboard | Next; core MVP |
| 5 | Final Testing, Deployment, PPT, Demo Video & Submission | Essential |

This approved six-module Lean MVP supersedes the former ten-module plan.
Surplus marketplace and advanced analytics are removed. Advanced forecasting
and restocking are optional only after core functionality and submission needs
are secured. Use 3–5 major steps per development module, related files together,
focused tests, and flexible priority-based work. Allow time for breaks, sleep,
deployment, presentation and demo; deadline December 13, 2026, 6 PM IST.
No dummy features or unrealistic completion guarantees.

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

Updated 12 December 2026 after local Module 3 build and verification.

- Modules 0–2 completed; Module 2 production checks developer-confirmed.
- Foundation commits: e56a462 (initialize), 602941b (timeout), e37e8f0 (docs).
- Module 2 commits: 3db2a3a (auth/onboarding), e40e870 (final production docs).
  Module 3 entry main and origin/main matched e40e870 with a clean working tree.
- Frontend: https://stockrescue-ai.vercel.app/; backend:
  https://stockrescue-ai-backend.onrender.com/.
- Supabase PostgreSQL, Sydney session pooler, SSL required.
- Migration chain: 1ae221edc41c → c78f0ffcc79b → e1be387f738d (head).
- New tables products, inventory_batches and stock_movements. Implementation
  paths and contracts: ARCHITECTURE.md and API_CONTRACTS.md.
- Existing auth, profile, session proxy and guards reused. Inventory is nested
  under /dashboard; server actions fetch verified session access token
  server-side and pass Bearer token to FastAPI. No token is serialized to the
  inventory UI. Cache Components and partialPrefetching stay disabled.

### Verification

Historical Module 2: earlier full backend suite 40/40; latest 39/40 (intermittent
database 503 during setup); failed test passed on retry. Manual API 10/10,
production 9/9 developer-confirmed.

- Database: upgraded from c78f0ffcc79b to e1be387f738d (head); Alembic
  check reported no new upgrade operations. All three new tables verified with
  RLS enabled, no tested privileges for anon/authenticated/service_role, and
  backend SELECT/INSERT/UPDATE privileges.
- Python compilation succeeded. Focused inventory integration suite: 4 passed,
  1 existing Starlette TestClient deprecation warning, 73.52 seconds.
- TypeScript, ESLint and Next.js 16.5.1 production build passed. 13/13 static
  pages generated by the build worker; /dashboard/inventory is dynamic.
- Local UI evidence: real product creation, batch receipt, 3-day expiry
  countdown, low-stock indicator, product price edit (₹35), batch cost edit
  (₹22), -4 stock adjustment with receipt/adjustment history, and disappearance
  from the Active products filter after archival. Explicit archived-filter
  readback and production smoke checks remain to be recorded.
- No fresh full backend regression was run in Module 3; historical Module 2
  latest full suite remains 39/40 with its failed test passing on retry.

### Outstanding security and production limitations

An earlier database password exposure remains unresolved. Use only synthetic
data until password rotation, local/hosted configuration updates and connectivity
retesting are completed. RLS and grants protect direct API access but the
privileged backend account can bypass RLS; ownership must be enforced in every
business query. No comprehensive security audit or immediate JWT-revocation
guarantee is claimed.

- Starlette TestClient deprecation warning persists. No new full-suite run or
  explicit concurrent-request stress test was executed in Module 3.
- Free-tier cold starts and intermittent database latency remain risks.
- Profile editing API exists; dedicated edit UI and full accessibility audit
  remain pending. No production-ready security claim.
- Module 3 Git commit/push and Render/Vercel smoke checks remain pending.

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
