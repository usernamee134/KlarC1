'use client';
import { useState } from 'react';
import { ArrowRight, Layers, RotateCcw } from 'lucide-react';
import { contentLevels, displayWord, getWord, modulesFor, type Sphere, type Word } from '@/content';
import type { Progress } from '@/lib/learning';
import { SpeakButton } from '../lesson/speak';
import { PageTitle } from './shared';
import SphereTabs from './sphere-tabs';
import Flashcards from './flashcards';
import { trWord } from '@/content/translate';
import { useI18n } from '@/i18n/client';

/** At most this many due words in one flashcard deck. */
const DUE_DECK_LIMIT = 20;

type Props = { progress: Progress; due: string[]; nextDue: number; onReview: () => void; onSphere: (s: Sphere) => void; onFlashcards: (results: Record<string, boolean>, startedAt: number, title: string) => void };

export default function Words({ progress, due, nextDue, onReview, onSphere, onFlashcards }: Props) {
  const { t, intl } = useI18n(); const w = t.words, f = t.flashcards;
  const [deck, setDeck] = useState<{ title: string; words: Word[] } | null>(null);
  const open = (title: string, words: Word[]) => { if (words.length) { setDeck({ title, words }); window.scrollTo({ top: 0 }); } };
  if (deck) return <Flashcards key={deck.title} title={deck.title} words={deck.words} onClose={() => setDeck(null)} onSave={(results, startedAt) => onFlashcards(results, startedAt, `${f.session} · ${deck.title}`)} />;
  const dueWords = due.slice(0, DUE_DECK_LIMIT).flatMap(id => { const word = getWord(id); return word ? [word] : []; });
  return <><PageTitle label={w.label} title={w.title} text={w.text} />
    <div className="review-reminder static"><RotateCcw size={20} /><span>{due.length ? w.due(due.length) : Number.isFinite(nextDue) ? w.next(new Date(nextDue).toLocaleString(intl, { dateStyle: 'short', timeStyle: 'short' })) : w.nothing}</span>
      {due.length > 0 && <button className="button secondary" onClick={() => open(f.dueDeck, dueWords)}><Layers size={17} />{f.cards}</button>}
      {due.length > 0 && <button className="button primary" onClick={onReview}>{w.review} <ArrowRight size={17} /></button>}</div>
    <SphereTabs value={progress.sphere} onChange={onSphere} />
    {contentLevels.map(level => modulesFor(progress.sphere, level).map(module => <section className="word-module" key={module.id}>
      <h2><span className="pill">{level}</span> {module.title}<button className="small-link word-module-cards" onClick={() => open(module.title, module.words)}><Layers size={16} />{f.cards}</button></h2>
      <ul className="word-list">{module.words.map(word => { const p = progress.words[word.id]; const stage = p?.stage || 0; return <li key={word.id}>
        <span className={`stage-badge s${stage}`} title={t.stages[stage]}>{t.stages[stage]}</span>
        <strong lang="de">{displayWord(word)}</strong><SpeakButton text={displayWord(word)} />
        <span className="muted">{trWord(word)}</span>
      </li>; })}</ul>
    </section>))}
  </>;
}
