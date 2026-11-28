/** Interface languages: UI text and the translations of the German course content. */
export const locales = ['ru', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';
/** localStorage key of the chosen language. */
export const LOCALE_KEY = 'klar-locale';

/** Each language under its own name, for the language picker. */
export const localeNames: Record<Locale, string> = { ru: 'Русский', en: 'English' };
/** Formats for dates and numbers. */
export const intlLocale: Record<Locale, string> = { ru: 'ru-RU', en: 'en-GB' };

export const isLocale = (value: unknown): value is Locale => typeof value === 'string' && (locales as readonly string[]).includes(value);
