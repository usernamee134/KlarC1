// Creates the anonymous analytics counters table (migrations/0006_events.sql) on the live D1. Idempotent.
// Usage: node --experimental-strip-types scripts/setup-events.mjs
import { readFile } from 'node:fs/promises';
process.loadEnvFile('.env.local');
const { d1Query } = await import('../src/lib/d1.ts');
const migration = await readFile(new URL('../migrations/0006_events.sql', import.meta.url), 'utf8');
for (const statement of migration.trim().split(/\n\s*\n/)) await d1Query(statement);
console.log('Analytics (events) schema ready.');
