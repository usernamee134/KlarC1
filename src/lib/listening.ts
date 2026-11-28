/** «Не могу слушать»: listening exercises are switched off for a while (like on the bus without headphones). */
const KEY = 'klar-no-listen-until';
export const LISTEN_TYPES: readonly string[] = ['listen', 'listen-sentence', 'dictation', 'listen-text'];
export const isListening = (type: string) => LISTEN_TYPES.includes(type);
/** False outside the browser (tests, prerender). */
export function listeningOff(now = Date.now()): boolean {
  try { return Number(localStorage.getItem(KEY)) > now; } catch { return false; }
}
export function setListeningOff(minutes = 60) { try { localStorage.setItem(KEY, String(Date.now() + minutes * 60000)); } catch {} }
export function setListeningOn() { try { localStorage.removeItem(KEY); } catch {} }
