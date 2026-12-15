CREATE TABLE IF NOT EXISTS workshops (
  id TEXT PRIMARY KEY,
  name_fa TEXT NOT NULL,
  zone_id TEXT NOT NULL,
  address_fa TEXT NOT NULL,
  owner_name_fa TEXT NOT NULL,
  phone TEXT NOT NULL,
  website_url TEXT,
  about_fa TEXT NOT NULL,
  methods_json TEXT NOT NULL,
  machines_json TEXT NOT NULL,
  materials_json TEXT NOT NULL,
  min_moq INTEGER NOT NULL DEFAULT 1,
  lead_time_min INTEGER NOT NULL DEFAULT 3,
  lead_time_max INTEGER NOT NULL DEFAULT 10,
  capacity TEXT NOT NULL DEFAULT 'normal',
  verified INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_workshops_zone ON workshops(zone_id);
CREATE INDEX IF NOT EXISTS idx_workshops_verified ON workshops(verified);
