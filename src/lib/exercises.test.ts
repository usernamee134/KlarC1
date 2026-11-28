import { test } from 'node:test';
import assert from 'node:assert/strict';
import { modules, moduleOfWord, LESSON_SIZE } from '../content/index.ts';
import { checkTyped, makeExercise, rng, type TypeExercise } from './exercises.ts';
import { poolFor } from './lesson.ts';

const typed = (answer: string, loose = false): TypeExercise => ({ id: 'x', tier: 'use', type: 'cloze-typed', kind: 'type', prompt: '', answer, accept: [], loose });

test('a one-letter slip in a long word is a typo; grammar endings and short words are not', () => {
  assert.deepEqual(checkTyped(typed('Schwachstelle'), 'Schwachstele'), { correct: true, typo: true, typoTokens: [0], note: checkTyped(typed('Schwachstelle'), 'Schwachstele').note });
  assert.equal(checkTyped(typed('kommt'), 'kommen').correct, false);
  assert.equal(checkTyped(typed('eine'), 'einen').correct, false);
  assert.equal(checkTyped(typed('Angriff'), 'Angreifer').correct, false);
  const sentence = checkTyped(typed('Der Angreifer nutzt die Schwachstelle aus.', true), 'Der Angrefer nutzt die Schwachstele aus');
  assert.ok(sentence.correct && sentence.typo);
  assert.deepEqual(sentence.typoTokens, [1, 4]);
  assert.equal(checkTyped(typed('Schwachstelle'), 'Schwachstelle').typo, undefined);
});

test('meaning distractors come from the same lesson first', () => {
  const module = modules.find(m => m.words.length >= 16)!;
  const word = module.words[0];
  const lessonTr = new Set(module.words.slice(0, LESSON_SIZE).map(w => w.ru));
  for (let seed = 1; seed <= 10; seed++) {
    const ex = makeExercise(word, 'meaning', poolFor([word]), rng(seed));
    assert.equal(ex.kind, 'choice');
    if (ex.kind !== 'choice') return;
    const wrong = ex.options.filter(o => o !== ex.answer);
    assert.equal(wrong.length, 3);
    for (const o of wrong) assert.ok(lessonTr.has(o), `${o} is from the lesson of ${word.de}`);
  }
  assert.equal(moduleOfWord(word.id), module);
});
