import type { Metadata, Viewport } from 'next';
import { I18nProvider } from '@/i18n/client';
import ru from '@/i18n/dict/ru';
import './globals.css';

export const metadata: Metadata = {
  title: ru.meta.title,
  description: ru.meta.description,
  applicationName: 'Klar C1',
  appleWebApp: { capable: true, title: 'Klar C1', statusBarStyle: 'default' },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8f3' },
    { media: '(prefers-color-scheme: dark)', color: '#121410' },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" /></head><body><I18nProvider>{children}</I18nProvider></body></html>; }
