import { defaultLocale, intlLocale, type Locale } from './locales.ts';
import ru, { type Dict } from './dict/ru.ts';
import en from './dict/en.ts';

export const dicts: Record<Locale, Dict> = { ru, en };

/**
 * Locale of the running page, for code outside React (exercise builders).
 * `I18nProvider` sets it before its children render; a language switch reloads the page.
 */
let current: Locale = defaultLocale;
export const setRuntimeLocale = (locale: Locale) => { current = locale; };
export const runtimeLocale = () => current;
/** Interface text of the running page. */
export const dict = (): Dict => dicts[current];
/** BCP 47 tag for `toLocaleString` and friends. */
export const intl = () => intlLocale[current];
