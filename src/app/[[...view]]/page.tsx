import { notFound } from 'next/navigation';
import KlarApp from '@/components/klar-app';
import { viewFromPath, viewPaths } from '@/lib/views';

export const dynamicParams = false;
/** One static page per screen. */
export function generateStaticParams() {
  return Object.values(viewPaths).map(path => ({ view: path.split('/').filter(Boolean) }));
}

export default async function Page({ params }: { params: Promise<{ view?: string[] }> }) {
  const segments = (await params).view ?? [];
  const view = viewFromPath('/' + segments.join('/'));
  if (!view) notFound();
  return <KlarApp initialView={view} />;
}
