import test from 'node:test';
import assert from 'node:assert/strict';
import { assignments, assignmentsFor } from './homework.ts';
import { getWord } from '../content/index.ts';

test('every homework word card points to an existing word', () => {
  for (const a of assignments) for (const id of a.words) assert.ok(getWord(id), `${a.id}: ${id}`);
  assert.equal(new Set(assignments.map(a => a.id)).size, assignments.length, 'unique ids');
});

test('tasks of a level: general ones plus those of the chosen field', () => {
  const ids = (level: string, sphere: string) => assignmentsFor(level, sphere).map(a => a.id);
  assert.deepEqual(ids('A1', 'alltag'), ['a1-introduction', 'a1-sick']);
  assert.ok(ids('A1', 'pflege').includes('a1-workday-pflege') && !ids('A1', 'pflege').includes('a1-workday-it'));
  assert.ok(ids('A2', 'informatik').includes('a2-status-update') && !ids('A2', 'informatik').includes('a2-shift-swap'));
  assert.deepEqual(ids('C1', 'pflege'), ['c1-discussion']);
  assert.deepEqual(ids('X', 'alltag'), ids('A1', 'alltag'), 'unknown level falls back to A1');
});
