'use client';
import { publicSpheres, spheres, type Sphere } from '@/content';
import { useI18n } from '@/i18n/client';

/** Public spheres first; admins (`all`) also get the hidden ones. */
const ordered = [...spheres.filter(s => publicSpheres.includes(s.id)).sort((a, b) => publicSpheres.indexOf(a.id) - publicSpheres.indexOf(b.id)), ...spheres.filter(s => !publicSpheres.includes(s.id))];

export default function SphereTabs({ value, onChange, all = false }: { value: Sphere; onChange: (s: Sphere) => void; all?: boolean }) {
  const { t } = useI18n();
  const visible = all ? ordered : ordered.filter(s => publicSpheres.includes(s.id));
  return <div className="sphere-tabs" role="tablist" aria-label={t.app.sphere}>{visible.map(s => <button key={s.id} role="tab" aria-selected={value === s.id} className={value === s.id ? 'selected' : ''} onClick={() => onChange(s.id)}>{t.spheres[s.id]}<small lang="de">{s.de}</small></button>)}</div>;
}
