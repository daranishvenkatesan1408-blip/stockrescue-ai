# StockRescue AI — Master Project Context

## 1. Project Identity

- Project Name: StockRescue AI
- Tagline: Rescue stock. Grow smarter.
- Hackathon: Rack It Up 2026
- Theme: Local Business & Commerce
- Target Users: Small and medium local retailers
- Project Type: AI-assisted retail inventory management platform
- Development Status: Module 1 — Project Foundation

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

## 5. Core Features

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

Deployment providers are planned and must be verified before
production deployment.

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

- Dashboard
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

| Module | Description | Planned Hours |
|---|---|---:|
| 0 | Project Planning | Completed before development |
| 1 | Project Foundation | 2 |
| 2 | Authentication & Retailer Management | 2.5 |
| 3 | Inventory Management | 4 |
| 4 | Sales Management | 3 |
| 5 | AI Intelligence Engine | 5 |
| 6 | Surplus Marketplace | 3 |
| 7 | Dashboard, Analytics & UI Integration | 3.5 |
| 8 | Testing, Security & Deployment | 3.5 |
| 9 | Documentation & Final Submission | 3 |

Planned development effort: 29.5 hours.

Actual progress and time estimates must be updated
throughout development.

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
- Never expose database passwords.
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

## 15. Current Foundation Status

Verified:

- Next.js frontend initialized.
- Soft Aurora Glass design implemented.
- Project branding and entrance animation implemented.
- Home and About pages implemented.
- FastAPI backend initialized.
- Environment configuration established.
- Supabase PostgreSQL 17.12 connected.
- SQLAlchemy database session verified.
- Alembic baseline migration applied.
- Current migration revision: 1ae221edc41c.
- Backend automated tests: 10 passed.
- Frontend lint and TypeScript checks passed.
- Frontend production build passed.
- Live frontend-backend-database connectivity verified.
- Offline detection and recovery verified.

Pending:

- Complete project documentation.
- Public GitHub repository and initial commit.
- Vercel and Render deployment.
- Public deployment verification.
- System Status navigation integration.
- Final verification of outstanding local checks.

Known limitations:

- Starlette TestClient httpx deprecation warning.
- ESLint 9 retained for dependency compatibility.
- Supabase project hosted in Sydney.
- Database baseline contains migration tracking only.
- Business tables and authentication are not implemented yet.
- System Status reports database availability through the
  backend, not through an independent database connection.
- Original Module 1 time allocation has been exceeded.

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
## Current Project Context - Module 1 Deployment

Updated: 12 December 2026.

Foundation deployed and production tests confirmed by developer. Next module: Authentication and Retailer Onboarding. Preserve approved UI, real backend integration, one chat per module and complete updated coding files. Documentation append exception applies only to Module 1. Database password rotation and final security testing remain pending. Hackathon deadline: 13 December 2026, 6 PM IST.
