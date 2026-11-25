'use client';
import { useEffect } from 'react';
import { track, visitSource } from '@/lib/track';

/** Counts one landing-page visit with its source; renders nothing. */
export default function TrackVisit() {
  useEffect(() => { track('visit', visitSource()); }, []);
  return null;
}
