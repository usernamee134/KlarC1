import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isBot, parseLead, upsertLeadParams } from './leads.ts';

const valid = { email: ' Olena@Example.com ', sphere: 'logistik', level: 'A1', country: 'de', comment: '  Lager  ', consent: true };

test('lead survey: valid answers are normalised', () => {
  const lead = parseLead(valid);
  assert.deepEqual(lead, { email: 'olena@example.com', sphere: 'logistik', level: 'A1', country: 'de', comment: 'Lager' });
  assert.deepEqual(upsertLeadParams(lead, 'uk', 5), ['olena@example.com', 'logistik', 'A1', 'de', 'uk', 'Lager', 5, 5]);
  assert.equal(parseLead({ ...valid, comment: undefined }).comment, '');
});

test('lead survey: rejects unknown options, long comments and missing consent', () => {
  assert.throws(() => parseLead({ ...valid, email: 'nope' }), /email/);
  assert.throws(() => parseLead({ ...valid, sphere: 'mathe' }), /сферу/);
  assert.throws(() => parseLead({ ...valid, level: 'C1' }), /уровень/);
  assert.throws(() => parseLead({ ...valid, country: 'ua' }), /страну/);
  assert.throws(() => parseLead({ ...valid, comment: 'x'.repeat(1001) }), /1000/);
  assert.throws(() => parseLead({ ...valid, consent: 'true' }), /согласие/);
});

test('lead survey: honeypot field marks bots', () => {
  assert.equal(isBot(valid), false);
  assert.equal(isBot({ ...valid, website: 'http://spam' }), true);
});
