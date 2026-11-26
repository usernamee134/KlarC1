'use client';
import { adminSpheres, publicSpheres, spheres, type Sphere } from '@/content';
import { useI18n } from '@/i18n/client';

/** Guests see the public spheres, admins (`all`) their own set. */
const pick = (ids: Sphere[]) => ids.map(id => spheres.find(s => s.id === id)!);
const publicList = pick(publicSpheres), adminList = pick(adminSpheres);

export default function SphereTabs({ value, onChange, all = false }: { value: Sphere; onChange: (s: Sphere) => void; all?: boolean }) {
  const { t } = useI18n();
  const visible = all ? adminList : publicList;
  return <div className="sphere-tabs" role="tablist" aria-label={t.app.sphere}>{visible.map(s => <button key={s.id} role="tab" aria-selected={value === s.id} className={value === s.id ? 'selected' : ''} onClick={() => onChange(s.id)}>{t.spheres[s.id]}<small lang="de">{s.de}</small></button>)}</div>;
}
