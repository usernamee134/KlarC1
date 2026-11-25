import type { Locale } from './locales.ts';

/** Transactional emails in each interface language. `link` is the one-time link of the email. */
export const emails: Record<Locale, { verify: { subject: string; text: (link: string) => string }; reset: { subject: string; text: (link: string) => string } }> = {
  ru: {
    verify: { subject: 'Подтверди email для Lernazo', text: link => `Подтверди свой email, чтобы войти в Lernazo.\n\n${link}\n\nСсылка действует 24 часа и используется один раз. После открытия нажми «Подтвердить email». Если ты не создавал аккаунт, проигнорируй письмо.` },
    reset: { subject: 'Сброс пароля Lernazo', text: link => `Задай новый пароль для Lernazo.\n\n${link}\n\nСсылка действует 30 минут и используется один раз. Если ты не запрашивал сброс, проигнорируй письмо.` },
  },
  uk: {
    verify: { subject: 'Підтверди email для Lernazo', text: link => `Підтверди свій email, щоб увійти в Lernazo.\n\n${link}\n\nПосилання діє 24 години й використовується один раз. Після відкриття натисни «Підтвердити email». Якщо ти не створював акаунт, проігноруй цей лист.` },
    reset: { subject: 'Скидання пароля Lernazo', text: link => `Задай новий пароль для Lernazo.\n\n${link}\n\nПосилання діє 30 хвилин і використовується один раз. Якщо ти не запитував скидання, проігноруй цей лист.` },
  },
  en: {
    verify: { subject: 'Confirm your email for Lernazo', text: link => `Confirm your email to sign in to Lernazo.\n\n${link}\n\nThe link is valid for 24 hours and works once. After opening it, press “Confirm email”. If you didn't create an account, ignore this email.` },
    reset: { subject: 'Reset your Lernazo password', text: link => `Set a new password for Lernazo.\n\n${link}\n\nThe link is valid for 30 minutes and works once. If you didn't ask for a reset, ignore this email.` },
  },
};
