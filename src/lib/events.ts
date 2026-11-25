import { d1Configured, d1Query } from './d1.ts';

/**
 * Anonymous product analytics: daily counters per event, detail and interface language.
 * No user ids, IPs or cookies are stored, so the funnel is counts, not people.
 */
export const eventNames = ['visit', 'register', 'lesson_start', 'lesson_done', 'tutor_start', 'homework_check', 'cards_done', 'lead'] as const;
export type EventName = typeof eventNames[number];
/** Events the browser may send to /api/event; the rest are recorded by the server itself. */
export const clientEvents: readonly EventName[] = ['visit', 'lesson_start', 'lesson_done', 'cards_done'];

/** Short ids only (sphere, scenario, source host); anything else becomes empty. */
export function cleanDetail(value: unknown): string {
  if (typeof value !== 'string') return '';
  const v = value.trim().toLowerCase();
  return /^[a-z0-9][a-z0-9._-]{0,39}$/.test(v) ? v : '';
}

export const isBotAgent = (ua: string | null) => !ua || /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|telegram|whatsapp|curl|wget|python|node-fetch|axios/i.test(ua);

export const eventDay = (now: number) => new Date(now).toISOString().slice(0, 10);

export const eventSql = `INSERT INTO events (day, name, detail, locale, count) VALUES (?, ?, ?, ?, 1)
ON CONFLICT(day, name, detail, locale) DO UPDATE SET count = count + 1`;
export const eventParams = (name: EventName, detail: unknown, locale: string, now: number) => [eventDay(now), name, cleanDetail(detail), cleanDetail(locale)];

/** Never throws and never blocks a feature: analytics failures are ignored. */
export async function recordEvent(name: EventName, detail: unknown = '', locale = '', now = Date.now()) {
  if (!d1Configured()) return;
  try { await d1Query(eventSql, eventParams(name, detail, locale, now)); } catch { /* ignore */ }
}

/** Body of a browser beacon: `{"name":"visit","detail":"t.me"}`, at most 1 KB. */
export function parseClientEvent(body: string): { name: EventName; detail: string } | null {
  if (body.length > 1024) return null;
  let input: unknown; try { input = JSON.parse(body); } catch { return null; }
  if (!input || typeof input !== 'object') return null;
  const { name, detail } = input as Record<string, unknown>;
  return typeof name === 'string' && (clientEvents as readonly string[]).includes(name) ? { name: name as EventName, detail: cleanDetail(detail) } : null;
}
