-- SignalForge AI Phase 2 workspace persistence
-- Run against the Neon Postgres database connected to the Vercel Preview project.

CREATE TABLE IF NOT EXISTS sf_competitors (
  id text PRIMARY KEY,
  name text NOT NULL,
  website text NOT NULL UNIQUE,
  industry text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  profile jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sf_research_reports (
  id text PRIMARY KEY,
  competitor_id text REFERENCES sf_competitors(id) ON DELETE SET NULL,
  company text NOT NULL,
  url text NOT NULL,
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  summary text NOT NULL,
  signals jsonb NOT NULL DEFAULT '[]'::jsonb,
  strengths jsonb NOT NULL DEFAULT '[]'::jsonb,
  risks jsonb NOT NULL DEFAULT '[]'::jsonb,
  evidence jsonb NOT NULL DEFAULT '[]'::jsonb,
  source text NOT NULL DEFAULT 'Retrieved public webpage + Gemini',
  model text NOT NULL DEFAULT '',
  analyzed_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sf_research_reports_analyzed_idx
  ON sf_research_reports(analyzed_at DESC);

CREATE INDEX IF NOT EXISTS sf_research_reports_competitor_idx
  ON sf_research_reports(competitor_id);
