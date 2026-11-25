CREATE TABLE IF NOT EXISTS leads (
 email TEXT PRIMARY KEY,
 sphere TEXT NOT NULL,
 level TEXT NOT NULL,
 country TEXT NOT NULL,
 locale TEXT NOT NULL,
 comment TEXT NOT NULL DEFAULT '',
 created_at INTEGER NOT NULL,
 updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS leads_sphere ON leads(sphere, created_at);
