// Funnel report from the anonymous counters (table `events`, lib/events.ts).
// Usage: node --experimental-strip-types scripts/stats.mjs [days=14]
// Counts are events, not people: one person can start many lessons; a reload is a second visit.
process.loadEnvFile('.env.local');
const { d1Query } = await import('../src/lib/d1.ts');
const days = Math.max(1, Math.min(365, Number(process.argv[2]) || 14));
const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
const rows = await d1Query('SELECT day, name, detail, locale, count FROM events WHERE day >= ? ORDER BY day', [since]);

const sum = (filter) => rows.filter(filter).reduce((n, r) => n + Number(r.count), 0);
const total = name => sum(r => r.name === name);
const by = (name, key) => Object.entries(rows.filter(r => r.name === name).reduce((m, r) => (m[r[key] || '—'] = (m[r[key] || '—'] || 0) + Number(r.count), m), {})).sort((a, b) => b[1] - a[1]);
const pct = (n, of) => of ? `${Math.round(n / of * 100)}%` : '–';

const funnel = [['visit', 'Landing visits'], ['lead', 'Survey sent (email)'], ['register', 'Registered'], ['lesson_start', 'Lessons started'], ['lesson_done', 'Lessons finished'], ['tutor_start', 'Tutor chats started'], ['homework_check', 'Homework checks'], ['cards_done', 'Flashcard decks']];
const visits = total('visit');
console.log(`\nLernazo funnel · last ${days} days (since ${since}, UTC)\n`);
for (const [name, label] of funnel) { const n = total(name); console.log(`${label.padEnd(24)} ${String(n).padStart(6)}   ${name === 'visit' ? '' : pct(n, visits) + ' of visits'}`); }

const section = (title, list) => { if (!list.length) return; console.log(`\n${title}`); for (const [k, n] of list) console.log(`  ${k.padEnd(28)} ${String(n).padStart(6)}`); };
section('Visits by source', by('visit', 'detail'));
section('Survey by source', by('lead', 'detail'));
section('Visits by language', by('visit', 'locale'));
section('Lessons started by field', by('lesson_start', 'detail'));
section('Tutor scenarios', by('tutor_start', 'detail'));
section('Homework tasks checked', by('homework_check', 'detail'));

const perDay = [...new Set(rows.map(r => r.day))];
if (perDay.length) {
  console.log('\nPer day          visit  lead  reg  lesson  tutor');
  for (const day of perDay) { const n = name => sum(r => r.day === day && r.name === name); console.log(`  ${day}   ${[n('visit'), n('lead'), n('register'), n('lesson_start'), n('tutor_start')].map((v, i) => String(v).padStart([5, 6, 5, 8, 7][i])).join('')}`); }
}
console.log('');
