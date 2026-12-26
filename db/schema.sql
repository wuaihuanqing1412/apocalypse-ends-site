-- Mythwoven Spell Workshop · Cloudflare D1 (SQLite) Schema
-- 初始化命令（仅需执行一次）：
--   npx wrangler d1 execute mythwoven_workshop --remote --file=./db/schema.sql

CREATE TABLE IF NOT EXISTS spells (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'combat',
  format TEXT NOT NULL DEFAULT 'aether_json',
  filename TEXT NOT NULL,
  icon_b64 TEXT NOT NULL DEFAULT '',
  source_preview TEXT NOT NULL DEFAULT '',
  payload TEXT NOT NULL,
  meta_json TEXT NOT NULL DEFAULT '{}',
  likes INTEGER NOT NULL DEFAULT 0,
  downloads INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_spells_created ON spells(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_spells_likes ON spells(likes DESC);
CREATE INDEX IF NOT EXISTS idx_spells_downloads ON spells(downloads DESC);
CREATE INDEX IF NOT EXISTS idx_spells_category ON spells(category);
CREATE INDEX IF NOT EXISTS idx_spells_format ON spells(format);

-- Additive migration. Existing rows and pre-migration counters stay intact.
CREATE TABLE IF NOT EXISTS workshop_identity (
  singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
  salt TEXT NOT NULL
);
INSERT OR IGNORE INTO workshop_identity VALUES (1, hex(randomblob(32)));

CREATE TABLE IF NOT EXISTS spell_likes (
  spell_id TEXT NOT NULL REFERENCES spells(id) ON DELETE CASCADE,
  voter TEXT NOT NULL,
  PRIMARY KEY (spell_id, voter)
);
CREATE TRIGGER IF NOT EXISTS spell_like_insert AFTER INSERT ON spell_likes
BEGIN
  UPDATE spells SET likes = likes + 1 WHERE id = NEW.spell_id;
END;

CREATE TABLE IF NOT EXISTS workshop_limits (
  client TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  attempts INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_limit_expiry ON workshop_limits(expires);
CREATE INDEX IF NOT EXISTS idx_spells_latest ON spells(created_at DESC, id DESC);
