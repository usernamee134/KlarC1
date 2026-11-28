import { test } from 'node:test';
import assert from 'node:assert/strict';
import ru from '../i18n/dict/ru.ts';
import en from '../i18n/dict/en.ts';
import { dict, setRuntimeLocale } from '../i18n/runtime.ts';
import { getWord, modules, readingFor } from '../content/index.ts';
import { setContentOverlay, trExample, trNote, trReading, trWord, type ContentOverlay } from '../content/translate.ts';
import { glossFor } from './gloss.ts';
import { buildLessonRun } from './lesson.ts';
import { studyTracks } from './study-focus.ts';

/** Every key of `a` exists in `b` with the same kind of value (string, function, array, object). */
function sameShape(a: unknown, b: unknown, path: string, open: Set<string>) {
  assert.equal(typeof b, typeof a, `${path}: type`);
  if (Array.isArray(a)) { assert.ok(Array.isArray(b) && b.length === a.length, `${path}: array length`); return; }
  if (!a || typeof a !== 'object' || open.has(path)) return;
  for (const key of Object.keys(a)) sameShape((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], `${path}.${key}`, open);
}

test('English dictionary has every Russian key, and the open maps cover their data', () => {
  sameShape(ru, en, 'dict', new Set(['dict.tracks']));
  for (const track of studyTracks) assert.ok(en.tracks[track], `track ${track}`);
  assert.equal(en.stages.length, ru.stages.length);
});

test('course translations: an overlay replaces the Russian text, missing entries fall back to it', () => {
  const module = modules.find(m => m.readings?.length)!;
  const word = module.words.find(w => w.note)!;
  const other = module.words.find(w => w !== word)!;
  const reading = readingFor(module, 0)!;
  const overlay: ContentOverlay = {
    words: { [word.id]: { tr: 'EN word', example: 'EN example' } },
    modules: {},
    readings: { [`${module.id}:0`]: { text: 'EN text', gloss: { zzz: 'EN gloss' }, questions: reading.questions.map(() => 'EN question'), translate: reading.translate.map(() => ({ tr: 'EN sentence', wrong: ['EN wrong 1', 'EN wrong 2'] })) } },
    common: {},
  };
  try {
    setContentOverlay(overlay);
    assert.equal(trWord(word), 'EN word');
    assert.equal(trExample(word), 'EN example');
    assert.equal(trNote(word), undefined, 'a Russian note is not shown next to an English translation');
    assert.equal(trWord(other), other.ru, 'untranslated word falls back to Russian');
    assert.equal(trReading(reading).text, 'EN text');
    assert.equal(glossFor('zzz', trReading(reading).gloss)?.tr, 'EN gloss');
    // The gloss index of module words is rebuilt for the new language.
    assert.equal(glossFor(word.de)?.tr, 'EN word');
    setRuntimeLocale('en');
    const run = buildLessonRun(module, 0, 7, 0);
    assert.match(run.title, /lesson 1$/);
    const translate = run.rounds.flat().find(s => s.kind === 'choice' && s.type === 'translate-to-ru');
    assert.ok(translate && translate.kind === 'choice' && translate.answer === 'EN sentence' && translate.optionsLang === 'tr');
  } finally {
    setContentOverlay(null); setRuntimeLocale('ru');
  }
  assert.equal(trWord(word), word.ru);
  assert.equal(glossFor(word.de)?.tr, getWord(word.id)!.ru);
  assert.equal(dict().run.review, 'Повторение');
});
