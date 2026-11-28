import type { MetadataRoute } from 'next';
import { BASE_PATH } from '@/lib/base-path';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: BASE_PATH + '/',
    name: 'Klar C1',
    short_name: 'Klar C1',
    description: 'Немецкий для учёбы и жизни в Вене.',
    start_url: BASE_PATH + '/',
    scope: BASE_PATH + '/',
    display: 'standalone',
    lang: 'ru',
    dir: 'ltr',
    background_color: '#f7f8f3',
    theme_color: '#f7f8f3',
    categories: ['education'],
    icons: [
      { src: BASE_PATH + '/icon/192', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: BASE_PATH + '/icon/512', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: BASE_PATH + '/icon-maskable', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
