/**
 * The site is served from a sub-path on GitHub Pages (`/KlarC1`). Set at build time via
 * NEXT_PUBLIC_BASE_PATH (see next.config.ts); empty in `next dev`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
/** URL of a file from `public/`: `asset('/audio/x.mp3')`. */
export const asset = (path: string) => BASE_PATH + path;
