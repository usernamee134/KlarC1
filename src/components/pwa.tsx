'use client';
import { useEffect, useState } from 'react';
import { Download, Share } from 'lucide-react';
import { asset, BASE_PATH } from '@/lib/base-path';
import { useI18n } from '@/i18n/client';

/** Registers the service worker (`src/app/sw.js/route.ts`) in production builds. */
export function useServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(asset('/sw.js'), { scope: BASE_PATH + '/', updateViaCache: 'none' }).catch(() => {});
  }, []);
}

/** False while the browser reports no network. */
export function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener('online', sync); window.addEventListener('offline', sync);
    return () => { window.removeEventListener('online', sync); window.removeEventListener('offline', sync); };
  }, []);
  return online;
}

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

/** «Install the app»: the browser prompt on Chrome/Android/desktop, a hint on iOS. Hidden once installed. */
export function InstallApp() {
  const t = useI18n().t.pwa;
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(true);
  const [hint, setHint] = useState(false);
  useEffect(() => {
    const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
    setInstalled(standalone);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    const onPrompt = (e: Event) => { e.preventDefault(); setPrompt(e as InstallPrompt); };
    const onInstalled = () => { setInstalled(true); setPrompt(null); };
    window.addEventListener('beforeinstallprompt', onPrompt); window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);
  if (installed || (!prompt && !ios)) return null;
  const install = async () => {
    if (!prompt) { setHint(h => !h); return; }
    await prompt.prompt();
    if ((await prompt.userChoice).outcome === 'accepted') setInstalled(true);
    setPrompt(null);
  };
  return <div className="install-app">
    <button className="button secondary" onClick={() => void install()}><Download size={16} />{t.install}</button>
    {hint && <p className="muted small" role="status"><Share size={14} /> {t.iosHint}</p>}
  </div>;
}
