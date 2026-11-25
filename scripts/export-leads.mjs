// Landing survey answers as CSV (stdout) + a short summary (stderr).
// Usage: node --experimental-strip-types scripts/export-leads.mjs > leads.csv
process.loadEnvFile('.env.local');
const { d1Query } = await import('../src/lib/d1.ts');
const rows = await d1Query('SELECT email, sphere, level, country, locale, comment, created_at, updated_at FROM leads ORDER BY created_at');
const cell = value => { const s = String(value ?? ''); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const iso = ms => new Date(Number(ms)).toISOString();
console.log('email,sphere,level,country,locale,comment,created,updated');
for (const r of rows) console.log([r.email, r.sphere, r.level, r.country, r.locale, r.comment, iso(r.created_at), iso(r.updated_at)].map(cell).join(','));
const count = key => Object.entries(rows.reduce((m, r) => (m[r[key]] = (m[r[key]] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', ');
console.error(`${rows.length} leads · sphere: ${count('sphere')} · level: ${count('level')} · country: ${count('country')}`);
