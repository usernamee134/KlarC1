'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Languages } from 'lucide-react';
import { defaultLocale, intlLocale, isLocale, LOCALE_KEY, localeNames, locales, type Locale } from './locales';
import { dicts, setRuntimeLocale } from './runtime';
import type { Dict } from './dict/ru';

type I18n = {
  locale: Locale;
  t: Dict;
  /** BCP 47 tag for dates and numbers. */
  intl: string;
  setLocale: (locale: Locale) => void;
};
const Context = createContext<I18n | null>(null);

function readLocale(): Locale {
  try { const saved = localStorage.getItem(LOCALE_KEY); if (isLocale(saved)) return saved; } catch {}
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : defaultLocale;
}

/** Remembers the choice and reloads, so cached runs and exercise texts switch too. */
function chooseLocale(locale: Locale) {
  try { localStorage.setItem(LOCALE_KEY, locale); } catch {}
  location.reload();
}

/**
 * The static HTML is rendered in the default language; the saved choice is applied after mount.
 * Children render only once the locale is known, so exercise builders read the right runtime locale.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale | null>(null);
  useEffect(() => {
    const chosen = readLocale();
    setRuntimeLocale(chosen);
    document.documentElement.lang = chosen;
    setLocale(chosen);
  }, []);
  if (!locale) return <div className="loading" />;
  return <Context.Provider value={{ locale, t: dicts[locale], intl: intlLocale[locale], setLocale: chooseLocale }}>{children}</Context.Provider>;
}

export function useI18n(): I18n {
  const value = useContext(Context);
  if (!value) throw new Error('useI18n needs <I18nProvider>');
  return value;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t, setLocale } = useI18n();
  return <label className={`language-switcher ${className || ''}`} title={t.language.label}>
    <Languages size={16} aria-hidden="true" />
    <span className="sr-only">{t.language.label}</span>
    <select value={locale} onChange={e => setLocale(e.target.value as Locale)}>
      {locales.map(l => <option key={l} value={l} lang={l}>{localeNames[l]}</option>)}
    </select>
  </label>;
}
