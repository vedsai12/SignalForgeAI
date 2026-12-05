# VELTRIX

VELTRIX is a competitive-intelligence workspace for competitor context, buying-signal review, sales enablement and source-backed public-page research.

## Current experience

- React 19, Vite 6 and TypeScript
- Express API deployed through a Vercel Node.js Function
- Lavender-and-white workspace shell with responsive navigation, animated transitions, keyboard command menu and interactive internal views
- Recharts visualizations derived from the data currently loaded in the workspace
- Public-page retrieval with URL validation, DNS checks, redirect validation, timeouts and response-size limits
- Gemini synthesis with source evidence, strengths, risks and signals
- Optional Bright Data Fetch API integration for four-page competitor scans (homepage, pricing, features and about)
- Persisted competitor snapshots with exact-text pricing and feature comparisons across scans

## VELTRIX access

The Preview includes email/password account creation and sign-in backed by Neon Postgres. Passwords use salted scrypt hashes; browser sessions use random opaque tokens stored only as SHA-256 hashes in the database and delivered in HttpOnly, SameSite=Lax cookies. Workspace API routes require an active session. Login and registration have per-runtime attempt limits. Email verification, password reset, MFA and account-level tenant isolation are not implemented yet. The Preview currently uses a shared workspace dataset, so keep it to a controlled demonstration rather than untrusted public customer data.

## Data integrity

The competitor, buying-signal, battlecard, alert and activity endpoints currently return seeded preview records. These are sample records and are not verified current market intelligence.

The live capability in this preview is on-demand public-page research:

1. A user supplies a public HTTP(S) URL.
2. The server validates the URL, checks DNS resolution, validates redirects and limits request time and response size.
3. Readable page text is extracted.
4. Gemini returns structured analysis limited to the supplied page content, including evidence items.

With Neon Postgres connected through Vercel Marketplace, successful research reports are persisted in `sf_research_reports`, and company profiles are upserted into `sf_competitors`. The Competitors page supports saved-record create, update and delete; Research Activity supports history and report deletion. Without `DATABASE_URL`, research remains available but is explicitly session-only. The current workspace has no sign-in or tenant isolation, so do not expose the Preview to untrusted users.

## Bright Data competitor scans

The multi-page scan requires both `BRIGHT_DATA_API_KEY` and `BRIGHT_DATA_FETCH_DATASET_ID` in the server environment, plus `GEMINI_API_KEY` and `DATABASE_URL`. The server calls Bright Data's Fetch API synchronous `POST https://api.brightdata.com/datasets/v3/scrape?dataset_id=...&format=json` endpoint with a JSON `input` list of public URLs. It attempts the homepage, `/pricing`, `/features` and `/about` paths; unavailable pages are skipped, and the scan fails if no page can be retrieved. Each scan stores its extracted summary and source-page references in `sf_competitor_snapshots` and compares exact normalized pricing/feature strings with the prior scan. The UI labels these as observed differences, not verified business changes. Scans are user-initiated; there are no scheduled crawls.

Create or select the Bright Data Fetch API “Collect by URL” dataset and copy its dataset ID. The current Preview scan is limited to a single homepage record while the Fetch API request flow is being validated. Multi-page pricing, features and about-page scans remain the next expansion. Review your plan and usage before running scans: a run can make up to four successful page requests.

## Local development

```bash
npm install
cp .env.example .env
# Add GEMINI_API_KEY to .env
npm run dev
```

## Environment variables

```env
GEMINI_API_KEY=your_gemini_api_key
DATABASE_URL=your_neon_pooled_postgres_url
BRIGHT_DATA_API_KEY=your_bright_data_api_key
BRIGHT_DATA_FETCH_DATASET_ID=your_fetch_api_dataset_id
```

`DATABASE_URL` is injected by the Neon Vercel Marketplace integration. Use the pooled connection string. The app initializes its two workspace tables idempotently on the first database-backed request; the matching SQL is also checked into `migrations/0001_workspace.sql`.

Keep credentials server-side. Never expose secrets through VITE_* variables or commit them to Git.

## Vercel preview

1. Import `vedsai12/SignalForgeAI` into Vercel.
2. Use `feat/premium-saas-upgrade` for the preview branch.
3. Add `GEMINI_API_KEY` for Preview.
4. Install Neon Postgres from the Vercel Marketplace and connect it to the `signalforge-ai` project for Preview only. Verify that `DATABASE_URL` is available to the Preview deployment.
5. Redeploy and test the homepage, `/api/status`, saved competitor CRUD and a public-page research run.

## Production work still required

This branch is a polished preview, not a complete multi-tenant production SaaS. Before customer onboarding, complete:
- Authentication, organization isolation and role-based authorization (saved records are currently a shared, SSO-protected Preview workspace)
- Authorization and ownership checks before allowing public/customer access to saved data
- Authentication, organization-level authorization and tenant isolation before customer onboarding
- Durable scheduled jobs, queue workers and genuine event delivery
- Durable scheduled jobs, queue workers and genuine event delivery
- Shared-store rate limiting, audit logs, observability and monitoring
- Automated API, browser, accessibility and responsive-layout tests
- Production security review and data retention controls

The Settings page reports these missing integrations instead of simulating successful connections.
