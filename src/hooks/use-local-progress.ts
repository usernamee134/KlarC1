'use client';
import { useCallback, useEffect, useRef, useState, type SetStateAction } from 'react';
import { initialProgress, restoreProgress, type Progress } from '@/lib/learning';

/** All progress lives in this browser. A backup file moves it between devices. */
const KEY = 'klar-progress-v1';
const BACKUP_KIND = 'klar-c1-backup';

function read(): Progress {
  try { const raw = localStorage.getItem(KEY); return restoreProgress(raw ? JSON.parse(raw) : initialProgress); } catch { return restoreProgress(initialProgress); }
}

export function useLocalProgress() {
  const [progress, setProgress] = useState<Progress>(() => restoreProgress(initialProgress));
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const live = useRef(progress);
  useEffect(() => { const p = read(); live.current = p; setProgress(p); setReady(true); }, []);
  // Another tab saved: take its progress.
  useEffect(() => {
    const sync = (e: StorageEvent) => { if (e.key === KEY) { const p = read(); live.current = p; setProgress(p); } };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const update = useCallback((change: SetStateAction<Progress>) => {
    const next = typeof change === 'function' ? change(live.current) : change;
    live.current = next; setProgress(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); setError(false); } catch { setError(true); }
  }, []);
  const exportFile = useCallback(() => {
    const body = JSON.stringify({ kind: BACKUP_KIND, savedAt: new Date().toISOString(), progress: live.current }, null, 1);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([body], { type: 'application/json' }));
    a.download = `klar-c1-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, []);
  /** Resolves false when the file is not a backup. */
  const importFile = useCallback(async (file: File) => {
    try {
      const data = JSON.parse(await file.text());
      if (data?.kind !== BACKUP_KIND || !data.progress) return false;
      update(restoreProgress(data.progress));
      return true;
    } catch { return false; }
  }, [update]);
  return { progress, ready, error, update, exportFile, importFile };
}
