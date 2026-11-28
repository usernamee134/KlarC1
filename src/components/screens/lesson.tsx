'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Copy, RotateCcw, Sparkles, X } from 'lucide-react';
import { displayWord, getModule, getWord, lessonWords } from '@/content';
import { advance, answerStep, currentStep, firstTryScore, PASS_SCORE, runProgress, skipListening, type Run } from '@/lib/lesson';
import { isListening, listeningOff, setListeningOff, setListeningOn } from '@/lib/listening';
import ExerciseView from '../lesson/exercise-view';
import { Empty } from './shared';
import { trSubtitle, trWord } from '@/content/translate';
import { checkWithAi, getAiKey, setAiKey, usedWords } from '@/lib/ai-check';
import type { Module, Word } from '@/content';
import { useI18n } from '@/i18n/client';

type Props = { run: Run | null; onChange: (run: Run) => void; onExit: () => void; onHome: () => void; onRestart: (run: Run) => void };

export default function LessonScreen({ run, onChange, onExit, onHome, onRestart }: Props) {
  const { t } = useI18n(); const l = t.lesson;
  const [audioOff, setAudioOff] = useState(false);
  useEffect(() => { setAudioOff(listeningOff()); }, [run?.round, run?.index]);
  // Listening switched off: listening steps built before that are replaced as they come.
  const current = run && currentStep(run);
  useEffect(() => { if (run && audioOff && current && current.kind !== 'intro' && current.kind !== 'reading' && isListening(current.type)) onChange(skipListening(run)); }, [run, audioOff, current, onChange]);
  if (!run) return <Empty icon={<BookOpen size={36} />} title={l.emptyTitle} text={l.emptyText} action={l.toHome} onClick={onHome} />;
  const step = currentStep(run);
  const { done, total } = runProgress(run);
  return <div className="lesson-run">
    <div className="run-top">
      <div><span className="eyebrow">{l.mode[run.mode]}</span><h1>{run.title}</h1></div>
      <button className="icon-button" aria-label={l.exit} title={l.exitTitle} onClick={() => { if (run.finished || confirm(l.exitConfirm)) onExit(); }}><X /></button>
    </div>
    <div className="run-progress" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}><span style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></div>
    {audioOff && <div className="notice" role="status"><p>{t.exercise.listeningOff}</p><button className="button secondary" onClick={() => { setListeningOn(); setAudioOff(false); }}>{t.exercise.listeningOnButton}</button></div>}
    <section className="lesson-paper">
      {step ? <ExerciseView key={`${run.round}:${run.index}:${step.id}`} step={step} onAnswer={correct => onChange(answerStep(run, correct))} onNext={() => onChange(advance(run))} onCantListen={() => { setListeningOff(); setAudioOff(true); onChange(skipListening(run)); }} />
        : <Summary run={run} onHome={onHome} onRestart={onRestart} />}
    </section>
  </div>;
}

function Summary({ run, onHome, onRestart }: { run: Run; onHome: () => void; onRestart: (run: Run) => void }) {
  const [text, setText] = useState(''); const [copied, setCopied] = useState(false);
  const l = useI18n().t.lesson;
  const entries = Object.entries(run.results);
  const hard = entries.filter(([, r]) => r.wrong > 0).map(([id]) => getWord(id)).filter(w => !!w);
  const module = run.moduleId ? getModule(run.moduleId) : undefined;
  const score = firstTryScore(run);
  const lessonList = module && run.lesson !== undefined ? lessonWords(module, run.lesson) : [];
  return <div className="completion run-summary">
    <CheckCircle2 size={52} />
    {run.mode === 'test' ? <><span className="eyebrow">{l.testResult}</span><h2>{Math.round(score * 100)} %</h2><p>{score >= PASS_SCORE ? l.passed : l.failed(PASS_SCORE * 100)}</p></>
      : <><span className="eyebrow">{run.mode === 'lesson' ? l.lessonDone : l.reviewDone}</span><h2>{l.cleanWords(entries.length - hard.length, entries.length)}</h2><p>{l.scheduled}</p>{run.text && <p><strong>{l.textLabel}</strong> {l.textScore(run.text.right, run.text.right + run.text.wrong)}</p>}</>}
    {hard.length > 0 && <div className="hard-words"><h3>{l.hardWords}</h3><ul>{hard.map(w => <li key={w!.id}><strong lang="de">{displayWord(w!)}</strong> — {trWord(w!)}</li>)}</ul></div>}
    {run.mode === 'lesson' && <div className="prompt-box production">
      <strong>{l.ownSentence}</strong>
      <p>{l.ownSentenceText} <span lang="de">{lessonList.slice(0, 4).map(displayWord).join(', ')}</span>…</p>
      <textarea lang="de" value={text} onChange={e => setText(e.target.value)} placeholder="Zum Beispiel: …" />
      {module && <OwnSentenceCheck text={text} module={module} words={lessonList} />}
      <button className="button secondary" disabled={!text.trim()} onClick={() => void navigator.clipboard?.writeText(l.tutorRequest(lessonList.map(displayWord).join(', '), text)).then(() => setCopied(true), () => {})}><Copy size={17} /> {copied ? l.copied : l.checkWithTutor}</button>
    </div>}
    <div className="summary-actions">
      {run.mode === 'test' && score < PASS_SCORE && module && <button className="button secondary" onClick={() => onRestart(run)}><RotateCcw size={17} /> {l.retryTest}</button>}
      <button className="button primary" onClick={onHome}>{l.toHome} <ArrowRight size={17} /></button>
    </div>
  </div>;
}

/** Lesson words found in the text (instantly) and a grammar + topic check by Gemini with the learner's own key. */
function OwnSentenceCheck({ text, module, words }: { text: string; module: Module; words: Word[] }) {
  const l = useI18n().t.lesson;
  const [key, setKey] = useState(''); const [draftKey, setDraftKey] = useState('');
  const [busy, setBusy] = useState(false); const [answer, setAnswer] = useState(''); const [error, setError] = useState('');
  useEffect(() => { setKey(getAiKey()); }, []);
  const used = usedWords(text, words.map(w => ({ de: w.de, display: displayWord(w) })));
  const check = async () => {
    setBusy(true); setError(''); setAnswer('');
    try { setAnswer(await checkWithAi({ text, topic: `${module.title} — ${trSubtitle(module)}`, words: words.map(displayWord), level: module.level, explainIn: l.aiExplainIn }, key)); }
    catch (e) { setError(l.aiFailed + (e instanceof Error ? e.message : String(e))); }
    finally { setBusy(false); }
  };
  return <div className="ai-check">
    {text.trim() && <p className="muted small">{l.wordsUsed(used, words.length)}</p>}
    {key ? <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      <button className="button primary" disabled={!text.trim() || busy} onClick={() => void check()}><Sparkles size={17} /> {busy ? l.aiChecking : l.aiCheck}</button>
      <button className="text-button" onClick={() => { setAiKey(''); setKey(''); }}>{l.aiKeyForget}</button>
    </div> : <form onSubmit={e => { e.preventDefault(); setAiKey(draftKey); setKey(draftKey.trim()); }} style={{ display: 'grid', gap: 8 }}>
      <label className="muted small">{l.aiKeyLabel} · <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">{l.aiKeyGet}</a></label>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}><input type="password" autoComplete="off" value={draftKey} onChange={e => setDraftKey(e.target.value)} placeholder="AIza…" style={{ flex: 1, minWidth: 200 }} /><button className="button secondary" disabled={!draftKey.trim()} type="submit">{l.aiKeySave}</button></div>
    </form>}
    {error && <p role="alert" className="muted">{error}</p>}
    {answer && <pre lang="de">{answer}</pre>}
  </div>;
}
