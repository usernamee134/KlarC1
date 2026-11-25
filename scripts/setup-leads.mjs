import { readFile } from 'node:fs/promises';
process.loadEnvFile('.env.local');
const { d1Query } = await import('../src/lib/d1.ts');
const migration = await readFile(new URL('../migrations/0005_leads.sql', import.meta.url), 'utf8');
for (const statement of migration.trim().split(/\n\s*\n/)) await d1Query(statement);
console.log('Leads (landing survey) schema ready.');
