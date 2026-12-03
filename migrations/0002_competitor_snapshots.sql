-- SignalForge AI Phase 3: durable multi-page competitor scan snapshots
-- The API also creates this table idempotently at runtime.

CREATE TABLE IF NOT EXISTS sf_competitor_snapshots (
  id text PRIMARY KEY,
  competitor_id text NOT NULL REFERENCES sf_competitors(id) ON DELETE CASCADE,
  company text NOT NULL,
  website text NOT NULL,
  summary text NOT NULL,
  snapshot jsonb NOT NULL,
  changes jsonb NOT NULL DEFAULT '{}'::jsonb,
  source_pages jsonb NOT NULL DEFAULT '[]'::jsonb,
  snapshot_hash text NOT NULL,
  analyzed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sf_competitor_snapshots_lookup_idx
  ON sf_competitor_snapshots(competitor_id, analyzed_at DESC);
