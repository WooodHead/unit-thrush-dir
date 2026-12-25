CREATE TABLE IF NOT EXISTS ut_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  units INTEGER NOT NULL,
  facilities INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ut_presets_owner_time ON ut_presets(owner_user_id, created_at DESC);
