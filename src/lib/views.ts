import { BASE_PATH } from './base-path.ts';

/** Every screen is its own static page (`/roadmap/` → `roadmap/index.html`), so a reload or a shared link works. */
export const viewPaths = { home: '/', roadmap: '/roadmap/', session: '/session/', review: '/review/', progress: '/progress/' } as const;
export type View = keyof typeof viewPaths;
/** Path as the browser shows it (with base path and trailing slash) → view. */
export function viewFromPath(path: string): View | undefined {
  let p = path.startsWith(BASE_PATH) ? path.slice(BASE_PATH.length) : path;
  if (!p.startsWith('/')) p = '/' + p;
  if (!p.endsWith('/')) p += '/';
  return (Object.keys(viewPaths) as View[]).find(v => viewPaths[v] === p);
}
export const browserPath = (view: View) => BASE_PATH + viewPaths[view];
