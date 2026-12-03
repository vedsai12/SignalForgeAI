# SignalForge AI

**Market intelligence for teams that move early.**

SignalForge AI is a GTM research workspace for collecting public company information, synthesizing competitor context and turning findings into sales enablement.

## Current application

The repository currently runs as a Vite + React + TypeScript frontend served by an Express + TypeScript backend.

- Premium responsive marketing site and workspace entry point
- Competitor, buying-signal, battle-card and intelligence-feed views
- Live public-page research endpoint (`POST /api/agent/live-research`)
- Gemini-powered synthesis of content retrieved from the submitted public webpage
- Evidence and source-aware output; unsupported details should be called out as unknown
- URL validation, public-address checks, redirect validation, request timeout and response-size limits for the live research route

## Stack

| Layer | Current implementation |
|---|---|
| Frontend | React 19, Vite 6, TypeScript |
| Styling | Tailwind CSS 4, custom CSS |
| Motion / charts | Motion, Recharts |
| Backend | Node.js, Express |
| AI | Google Gemini via `@google/genai` |
| Existing state | In-memory server state |

## Run locally

```bash
npm install
cp .env.example .env
# Add your Gemini API key to .env
npm run dev
```

The Express server listens on port 3000 and serves the Vite app in development.

## Environment variables

```env
GEMINI_API_KEY=your_gemini_api_key
```

Keep secrets on the server. Never expose provider keys through `VITE_*` or client-side code.

## Live public-page research

The landing page's research form calls `POST /api/agent/live-research` with:

```json
{ "url": "https://example.com" }
```

The backend retrieves a public HTML page, extracts readable text and asks Gemini to produce a structured summary, signals, strengths, risks and evidence notes. Websites may block automated requests or return insufficient content; those conditions are returned as errors rather than replaced with fabricated results.

## Important production work still required

This repository is an active prototype, not yet a fully production-hardened multi-tenant SaaS. Before opening it to customers, complete:

1. Persistent PostgreSQL storage and migrations (replace in-memory state).
2. Authentication, organization/workspace isolation and role-based authorization.
3. A real Bright Data integration using the official API and credentials; current live-page research uses a controlled direct public-page fetch.
4. A durable background job queue, scheduled monitoring and real event delivery.
5. Rate limiting, abuse controls, observability, audit logs and automated tests.
6. Deployment configuration, secrets management, domain and production smoke tests.

Do not interpret sample records in the existing workspace as verified current market intelligence. The new live research flow is the source-backed entry point.

## Repository

https://github.com/vedsai12/SignalForgeAI
