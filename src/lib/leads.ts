import { AuthError, emailValue } from './auth-local.ts';
import { LEAD_COMMENT_MAX, leadCountries, leadLevels, leadSpheres, type LeadCountry, type LeadLevel, type LeadSphere } from './lead-options.ts';

export type Lead = { email: string; sphere: LeadSphere; level: LeadLevel; country: LeadCountry; comment: string };

const oneOf = <T extends string>(list: readonly T[], value: unknown): value is T => typeof value === 'string' && (list as readonly string[]).includes(value);

/** Validates the survey form. Messages are Russian; the client maps them by exact text. */
export function parseLead(input: Record<string, unknown>): Lead {
  const email = emailValue(input.email);
  if (!oneOf(leadSpheres, input.sphere)) throw new AuthError(400, 'Выбери сферу.');
  if (!oneOf(leadLevels, input.level)) throw new AuthError(400, 'Выбери уровень немецкого.');
  if (!oneOf(leadCountries, input.country)) throw new AuthError(400, 'Выбери страну.');
  const comment = input.comment === undefined || input.comment === null ? '' : input.comment;
  if (typeof comment !== 'string' || comment.length > LEAD_COMMENT_MAX) throw new AuthError(400, 'Комментарий — до 1000 символов.');
  if (input.consent !== true) throw new AuthError(400, 'Нужно согласие на хранение email.');
  return { email, sphere: input.sphere, level: input.level, country: input.country, comment: comment.trim() };
}

/** Bots fill every field; people never see this one. */
export const isBot = (input: Record<string, unknown>) => typeof input.website === 'string' && input.website.trim() !== '';

/** One row per email: sending the form again updates the answers. */
export const upsertLeadSql = `INSERT INTO leads (email, sphere, level, country, locale, comment, created_at, updated_at)
VALUES (?, ?, ?, ?, ?, ?, ?, ?)
ON CONFLICT(email) DO UPDATE SET sphere = excluded.sphere, level = excluded.level, country = excluded.country,
 locale = excluded.locale, comment = excluded.comment, updated_at = excluded.updated_at`;

export const upsertLeadParams = (lead: Lead, locale: string, now: number) =>
  [lead.email, lead.sphere, lead.level, lead.country, locale, lead.comment, now, now];
