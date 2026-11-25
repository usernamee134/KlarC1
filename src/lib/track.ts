/** Browser side of the anonymous analytics (lib/events.ts). Fire-and-forget, never throws. */
export function track(name: 'visit' | 'lesson_start' | 'lesson_done' | 'cards_done', detail = '') {
  try {
    const body = JSON.stringify({ name, detail });
    if (navigator.sendBeacon?.('/api/event', body)) return;
    void fetch('/api/event', { method: 'POST', body, keepalive: true }).catch(() => {});
  } catch { /* analytics must never break the page */ }
}

/** Where a visitor came from: `?utm_source=…`, else the referring site's host, else `direct`. */
export function visitSource(href = location.href, referrer = document.referrer): string {
  try {
    const url = new URL(href); const utm = url.searchParams.get('utm_source');
    if (utm) return utm.trim().toLowerCase().slice(0, 40);
    if (!referrer) return 'direct';
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    return host === url.hostname.replace(/^www\./, '') ? 'direct' : host;
  } catch { return 'direct'; }
}
