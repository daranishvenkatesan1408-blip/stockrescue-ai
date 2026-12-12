# StockRescue AI — Master Project Context

## 1. Project Identity

- Project Name: StockRescue AI
- Tagline: Rescue stock. Grow smarter.
- Hackathon: Rack It Up 2026
- Theme: Local Business & Commerce
- Target Users: Small and medium local retailers
- Project Type: AI-assisted retail inventory management platform
- Development Status: Module 2 — Functionally complete and deployed; security exception open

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

StockRescue AI is an intelligent retail management platform
that combines inventory management, sales tracking, demand
forecasting, expiry risk analysis, smart recommendations,
surplus stock matching, and business analytics.

The platform helps retailers make informed decisions using
actual inventory and sales data.

## 4. Project Objectives

- Reduce avoidable inventory waste.
- Identify products approaching expiry.
- Forecast future product demand.
- Recommend appropriate discounts.
- Improve restocking decisions.
- Connect retailers with surplus stock opportunities.
- Provide actionable business insights.
- Deliver a simple and accessible retail management experience.

## 5. Core Features (approved product vision; inventory onward remains planned)

Implemented locally in Module 2: email/password registration and login, email verification callback, cookie-based session refresh, retailer profile onboarding, own-profile APIs, protected dashboard, and authentication-aware navigation.

### 5.1 Inventory Management

- Product creation and management.
- Category and SKU management.
- Batch-level inventory tracking.
- Expiry date tracking.
- Stock quantity management.
- Stock movement history.
- Low-stock identification.

### 5.2 Sales Management

- Record actual sales transactions.
- Automatically update inventory quantities.
- Maintain sales history.
- Calculate revenue and cost information.
- Apply First Expired, First Out (FEFO).
- Prevent expired stock sales and overselling.

### 5.3 Expiry Risk Prediction

- Identify products approaching expiry.
- Estimate demand before expiry.
- Calculate potential surplus quantities.
- Classify expiry risk levels.
- Provide actionable recommendations.

### 5.4 Demand Forecasting

- Analyze historical daily sales.
- Use moving-average forecasting.
- Apply regression models when sufficient data exists.
- Forecast demand for the next seven days.
- Clearly identify insufficient historical data.
- Compare model performance against simple baselines.

### 5.5 Smart Discounts

- Recommend discounts based on expiry urgency.
- Consider surplus quantities and product cost.
- Protect configured minimum margins.
- Provide understandable recommendation reasons.
- Allow retailers to make final decisions.

### 5.6 Restocking Recommendations

- Analyze available usable inventory.
- Consider forecasted demand and safety stock.
- Recommend appropriate reorder quantities.
- Avoid unnecessary restocking of high-risk products.

### 5.7 Surplus Stock Marketplace

- Publish eligible surplus stock listings.
- Discover surplus stock from other retailers.
- Match products using relevant business criteria.
- Send and manage purchase requests.
- Accept or reject requests.
- Confirm stock transfers.
- Prevent duplicate transfers and overselling.

Online payments are outside the MVP scope.

### 5.8 Business Analytics

- Revenue and sales trends.
- Inventory performance.
- Expiry and waste risk analysis.
- Stock availability.
- Product performance.
- Actionable business recommendations.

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

- Pandas
- NumPy
- Scikit-learn
- Statistical forecasting
- Explainable rule-based recommendations

Intelligence dependencies will be installed during Module 5.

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

- Retailer onboarding (implemented locally)
- Dashboard (retailer profile implemented locally; analytics planned)
- Inventory
- Sales
- AI Insights
- Surplus Marketplace
- Analytics
- Help & Guide
- Settings

Only implemented functionality should be presented as
available to users.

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
| 2 | Authentication & Retailer Onboarding | Functionally complete; deployed and production checks confirmed by developer; security exception open |
| 3 | Inventory Management | Next; essential |
| 4 | Sales Management | Essential |
| 5 | AI Intelligence Engine | Essential lean implementation |
| 6 | Surplus Marketplace | Optional / scope-dependent |
| 7 | Dashboard & Analytics | Essential basic integration; advanced analytics optional |
| 8 | Testing, Security & Deployment | Essential |
| 9 | Documentation & Final Submission | Essential |

The original approximately 29.5-hour estimate is historical, not a fixed schedule.
Use the approved flexible priority-based Lean MVP approach: complete the next
valuable working feature, test it, and preserve submission time for deployment,
documentation, demo video, presentation, breaks and sleep. Do not enforce rigid
hour-by-hour deadlines. Defer optional functions rather than deliver dummy or
broken features.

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
- Proceed through manageable steps.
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

Prioritize core inventory, safe sales, explainable expiry risk/demand forecasts and actionable recommendations, with basic actual-data analytics. Surplus marketplace and advanced features are optional if time allows.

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

Updated 12 December 2026 (after developer-confirmed Module 2 deployment and testing).

- Module 0 planning completed. Module 1 foundation deployed and approved.
- Foundation commits: e56a462 (initialize), 602941b (API timeout), e37e8f0 (final documentation); main/origin/main matched e37e8f0 at Module 2 entry.
- Existing live frontend: https://stockrescue-ai.vercel.app/
- Existing live backend: https://stockrescue-ai-backend.onrender.com/
- Database: Supabase PostgreSQL, Sydney, session pooler, SSL required.
- Current migration: c78f0ffcc79b (head), following baseline 1ae221edc41c.
- Module 2: Supabase Email Auth, ES256 JWKS verification, centralized API errors,
  validated own-profile create/read/update, retailer table RLS and restricted API
  roles, real onboarding, login/signup, callback, browser/server clients, proxy,
  server-side checks, dynamic protected pages and logout implemented and deployed (developer confirmed).
- The dashboard shows actual retailer profile data, not inventory or finance stats.
- Auth routes: /login, /signup, /auth/callback, /auth/verification-error,
  /onboarding and /dashboard. Public Home, About and Status remain available.
- Profile editing exists at API level; no frontend edit UI yet.
- Cache Components disabled and partialPrefetching removed to resolve prerendering
  issues; current frontend production build succeeds.

### Verification

- Earlier complete backend run: 40 passed, 0 failed, 1 warning in 62.76 seconds.
- Latest complete backend run: 39 passed, 1 failed, 1 warning in 7752.16 seconds.
- Failure: `test_null_update_rejected` received HTTP 503 during profile creation,
  before the null-validation assertion; underlying database cause not confirmed.
- Targeted retry of the failed test: 1 passed, 1 warning in 10.44 seconds.
- Latest frontend: TypeScript, ESLint and production build passed; 12/12 static
  pages generated. Dashboard/onboarding/callback are dynamic routes.
- Manual retailer API checks: 10/10 passed, including real Supabase JWTs and two
  separate synthetic retailer profiles.
- Automated retailer test-record cleanup: zero leftover records, developer confirmed.

### Outstanding security and production limitations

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

- Starlette TestClient deprecation warning remains; keep dependencies stable during MVP.
- Swagger error responses are not fully documented; backend error recovery UI,
  comprehensive accessibility testing and final security review remain pending.
- Production free-tier cold starts and intermittent database latency remain risks.
- Module 2 Git push, Render/Vercel deployment and all nine production functional checks were confirmed by the developer. Exact latest commit hash and deployment logs were not supplied. Functionally complete with open security exception. Final documentation closure commit is to be applied before Module 3 starts in a new chat.

## 16. Project Success Criteria

StockRescue AI is successful when retailers can:

1. Register and securely access their own business account.
2. Manage products and inventory batches.
3. Record sales and update stock accurately.
4. Identify inventory at risk of expiry.
5. View demand forecasts and smart recommendations.
6. Manage surplus inventory opportunities.
7. Analyze actual business performance.
8. Access the application through a working public deployment.

All completed functionality must be tested and documented.

---

StockRescue AI
Rescue stock. Grow smarter.
