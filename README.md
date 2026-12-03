# SignalForge AI

SignalForge AI is a GTM market-intelligence workspace for competitor context, buying-signal review, sales enablement and source-backed public-page research.

## Current experience

- React 19, Vite 6 and TypeScript
- Express API deployed through a Vercel Node.js Function
- Premium dark workspace shell with responsive navigation, animated transitions, keyboard command menu and interactive internal views
- Recharts visualizations derived from the data currently loaded in the workspace
- Public-page retrieval with URL validation, DNS checks, redirect validation, timeouts and response-size limits
- Gemini synthesis with source evidence, strengths, risks and signals

## Data integrity

The competitor, buying-signal, battlecard, alert and activity endpoints currently return seeded preview records. These are sample records and are not verified current market intelligence.

The live capability in this preview is on-demand public-page research:

1. A user supplies a public HTTP(S) URL.
2. The server validates the URL, checks DNS resolution, validates redirects and limits request time and response size.
3. Readable page text is extracted.
4. Gemini returns structured analysis limited to the supplied page content, including evidence items.

Research reports are held in the current browser session. They are not persisted to a database or shared between users.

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
```

Keep credentials server-side. Never expose secrets through VITE_* variables or commit them to Git.

## Vercel preview

1. Import `vedsai12/SignalForgeAI` into Vercel.
2. Use `feat/premium-saas-upgrade` for the preview branch.
3. Add `GEMINI_API_KEY` in Project Settings → Environment Variables for Preview.
4. Redeploy and test the homepage, `/api/status`, and a public-page research run.

## Production work still required

This branch is a polished preview, not a complete multi-tenant production SaaS. Before customer onboarding, complete:
- PostgreSQL storage, migrations and durable research-report persistence
- Authentication, organization isolation and role-based authorization
- A real Bright Data integration with credentials and job execution
- Durable scheduled jobs, queue workers and genuine event delivery
- Shared-store rate limiting, audit logs, observability and monitoring
- Automated API, browser, accessibility and responsive-layout tests
- Production security review and data retention controls

The Settings page reports these missing integrations instead of simulating successful connections.
