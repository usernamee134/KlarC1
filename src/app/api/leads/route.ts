import { localeFromRequest } from '@/i18n/server';
import { requireD1 } from '@/lib/auth';
import { limit } from '@/lib/auth-local';
import { authFailure, authInput, authResponse } from '@/lib/auth-http';
import { verifiedClientIp } from '@/lib/client-ip';
import { d1Query } from '@/lib/d1';
import { isBot, parseLead, upsertLeadParams, upsertLeadSql } from '@/lib/leads';
import { recordEvent } from '@/lib/events';

export const runtime = 'nodejs';

/** Landing-page survey: email + which field, level and country. No account needed. */
export async function POST(request: Request) {
  try {
    const input = await authInput(request);
    limit(`lead:${verifiedClientIp(request.headers) ?? 'unknown'}`);
    if (isBot(input)) return authResponse({ ok: true }, 202);
    const lead = parseLead(input);
    requireD1();
    await d1Query(upsertLeadSql, upsertLeadParams(lead, localeFromRequest(request), Date.now()));
    await recordEvent('lead', input.source, localeFromRequest(request));
    return authResponse({ ok: true }, 202);
  } catch (error) { return authFailure(error); }
}
