import { localeFromRequest } from '@/i18n/server';
import { verifiedClientIp } from '@/lib/client-ip';
import { isBotAgent, parseClientEvent, recordEvent } from '@/lib/events';
import { isSameOriginRequest } from '@/lib/request-origin';

export const runtime = 'nodejs';

/** Per-IP cap of beacons per hour, in memory: enough for real use, stops trivial counter spam. */
const HOURLY_LIMIT = 300;
const hits = new Map<string, { count: number; reset: number }>();
function allow(key: string, now = Date.now()) {
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.reset < now) { hits.set(key, { count: 1, reset: now + 3600_000 }); return true; }
  return ++entry.count <= HOURLY_LIMIT;
}

/** Anonymous analytics beacon (lib/track.ts). Always 204: the browser does not wait for or read it. */
export async function POST(request: Request) {
  const done = new Response(null, { status: 204 });
  if (!isSameOriginRequest(request, process.env.APP_ORIGIN) || isBotAgent(request.headers.get('user-agent'))) return done;
  const event = parseClientEvent(await request.text().catch(() => ''));
  if (!event || !allow(verifiedClientIp(request.headers) ?? 'unknown')) return done;
  await recordEvent(event.name, event.detail, localeFromRequest(request));
  return done;
}
