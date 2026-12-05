-- VELTRIX authentication: salted scrypt password hashes and opaque server sessions.
-- Workspace data remains shared in this preview; tenant isolation is a separate production requirement.

CREATE TABLE IF NOT EXISTS sf_users (
  id text PRIMARY KEY,
  email text NOT NULL UNIQUE,
  full_name text NOT NULL,
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sf_sessions (
  token_hash text PRIMARY KEY,
  user_id text NOT NULL REFERENCES sf_users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sf_sessions_expiry_idx ON sf_sessions(expires_at);
