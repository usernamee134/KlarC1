'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useI18n } from '@/i18n/client';
import { serverText } from '@/i18n/runtime';
import { visitSource } from '@/lib/track';
import { LEAD_COMMENT_MAX, leadCountries, leadLevels, leadSpheres } from '@/lib/lead-options';

/** Landing-page survey: what German people need. Works without an account. */
export default function LeadForm() {
  const { t: { guest: { survey: s } } } = useI18n();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? '');
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: field('email'), sphere: field('sphere'), level: field('level'), country: field('country'), comment: field('comment'), consent: form.get('consent') === 'on', website: field('website'), source: visitSource() }),
      });
      if (!response.ok) throw new Error(serverText((await response.json().catch(() => ({}))).error, s.failed));
      setDone(true);
    } catch (reason) { setError(reason instanceof Error ? reason.message : s.failed); }
    finally { setBusy(false); }
  }

  if (done) return <p className="lead-thanks" role="status"><CheckCircle2 size={22} aria-hidden="true" />{s.thanks}</p>;
  return <form className="lead-form" onSubmit={submit}>
    <label>{s.email}<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
    <label>{s.sphere}<select name="sphere" required defaultValue=""><option value="" disabled>{s.choose}</option>{leadSpheres.map(v => <option key={v} value={v}>{s.spheres[v]}</option>)}</select></label>
    <div className="lead-row">
      <label>{s.level}<select name="level" required defaultValue=""><option value="" disabled>{s.choose}</option>{leadLevels.map(v => <option key={v} value={v}>{s.levels[v]}</option>)}</select></label>
      <label>{s.country}<select name="country" required defaultValue=""><option value="" disabled>{s.choose}</option>{leadCountries.map(v => <option key={v} value={v}>{s.countries[v]}</option>)}</select></label>
    </div>
    <label>{s.comment}<textarea name="comment" rows={3} maxLength={LEAD_COMMENT_MAX} placeholder={s.commentPlaceholder} /></label>
    <label className="lead-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label className="lead-consent"><input name="consent" type="checkbox" required /><span>{s.consent}</span></label>
    {error && <p className="notice" role="alert">{error}</p>}
    <button className="button primary" type="submit" disabled={busy}>{busy ? s.sending : s.submit} <ArrowRight size={17} /></button>
  </form>;
}
