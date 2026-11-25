'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, RotateCcw, X } from 'lucide-react';
import { displayWord, type Word } from '@/content';
import { trWord } from '@/content/translate';
import WordCard from '../lesson/word-card';
import { SpeakButton } from '../lesson/speak';
import { useI18n } from '@/i18n/client';

const shuffle = <T,>(list: T[]) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/**
 * Self-assessed flashcards: the front shows the German word (or the translation when reversed),
 * the back the whole word card. Answers go to `onSave` once: when the deck is done or on leaving.
 */
export default function Flashcards({ title, words, onSave, onClose }: { title: string; words: Word[]; onSave: (results: Record<string, boolean>, startedAt: number) => void; onClose: () => void }) {
  const f = useI18n().t.flashcards;
  const [deck, setDeck] = useState(() => shuffle(words));
  const [index, setIndex] = useState(0); const [flipped, setFlipped] = useState(false); const [reverse, setReverse] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const started = useRef(Date.now()); const saved = useRef(false);
  const done = index >= deck.length; const word = deck[index];
  const save = useCallback(() => { if (!saved.current && Object.keys(results).length) { saved.current = true; onSave(results, started.current); } }, [results, onSave]);
  useEffect(() => { if (done) save(); }, [done, save]);
  const answer = useCallback((known: boolean) => { if (!word || !flipped) return; setResults(r => ({ ...r, [word.id]: known })); setFlipped(false); setIndex(i => i + 1); }, [word, flipped]);
  const leave = () => { save(); onClose(); };
  const again = () => { const unknown = deck.filter(w => results[w.id] === false); setDeck(shuffle(unknown)); setIndex(0); setFlipped(false); setResults({}); saved.current = false; started.current = Date.now(); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (done || (e.target as HTMLElement)?.closest('input, textarea, select')) return;
      if (e.key === ' ' || e.key === 'Enter') { if (!flipped) { e.preventDefault(); setFlipped(true); } }
      else if (e.key === 'ArrowLeft' || e.key === '1') answer(false);
      else if (e.key === 'ArrowRight' || e.key === '2') answer(true);
    };
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key);
  }, [done, flipped, answer]);

  const known = Object.values(results).filter(Boolean).length; const unknown = Object.values(results).length - known;
  return <section className="flashcards" aria-label={f.label}>
    <div className="flashcards-top"><button className="small-link" onClick={leave}><ArrowLeft size={18} />{f.back}</button><strong>{title}</strong>
      {!done && <span className="muted small">{f.progress(index + 1, deck.length)}</span>}</div>
    {done ? <div className="review-panel flashcard-done"><h2>{f.doneTitle}</h2><p className="lead">{f.doneText(known, deck.length)}</p>
      <div className="review-actions">{unknown > 0 && <button className="button primary" onClick={again}><RotateCcw size={18} />{f.again(unknown)}</button>}<button className="button secondary" onClick={onClose}>{f.back}</button></div></div>
    : <>
      <label className="flashcard-reverse muted small"><input type="checkbox" checked={reverse} onChange={e => { setReverse(e.target.checked); setFlipped(false); }} />{f.reverse}</label>
      <div className={`review-panel flashcard ${flipped ? 'flipped' : ''}`}>
        {!flipped ? <button className="flashcard-front" onClick={() => setFlipped(true)} aria-label={f.flip}>
          {reverse ? <span className="flashcard-word">{trWord(word)}</span> : <span className="flashcard-word" lang="de">{displayWord(word)}</span>}
          <span className="muted small">{f.flip}</span>
        </button>
        : <div className="flashcard-back"><WordCard word={word} /></div>}
        {!flipped && !reverse && <SpeakButton text={displayWord(word)} />}
      </div>
      <div className="flashcard-actions">
        <button className="button secondary" disabled={!flipped} onClick={() => answer(false)}><X size={18} />{f.dontKnow}</button>
        <button className="button primary" disabled={!flipped} onClick={() => answer(true)}><Check size={18} />{f.know}</button>
      </div>
      <p className="muted small flashcard-hint">{f.hint}</p>
    </>}
  </section>;
}
