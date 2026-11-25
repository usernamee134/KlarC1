import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanDetail, eventParams, isBotAgent, parseClientEvent, recordEvent } from './events.ts';

test('event details keep only short ids; params are day, name, detail, locale', () => {
  assert.equal(cleanDetail(' T.me '), 't.me');
  assert.equal(cleanDetail('pflege-interview'), 'pflege-interview');
  assert.equal(cleanDetail('olena@example.com'), '', 'no emails or free text');
  assert.equal(cleanDetail('x'.repeat(41)), '');
  assert.equal(cleanDetail(42), '');
  assert.deepEqual(eventParams('visit', 'facebook.com', 'uk', Date.UTC(2026, 10, 25, 23, 59)), ['2026-11-25', 'visit', 'facebook.com', 'uk']);
});

test('browser beacons: only allowed client events, small bodies', () => {
  assert.deepEqual(parseClientEvent('{"name":"visit","detail":"t.me"}'), { name: 'visit', detail: 't.me' });
  assert.equal(parseClientEvent('{"name":"lead"}'), null, 'server-only events cannot be sent by the browser');
  assert.equal(parseClientEvent('{"name":"register"}'), null);
  assert.equal(parseClientEvent('not json'), null);
  assert.equal(parseClientEvent(JSON.stringify({ name: 'visit', detail: 'x'.repeat(2000) })), null);
});

test('bots and scripts are not counted; recording without D1 is a no-op', async () => {
  assert.ok(isBotAgent('Mozilla/5.0 (compatible; Googlebot/2.1)'));
  assert.ok(isBotAgent('TelegramBot (like TwitterBot)'));
  assert.ok(isBotAgent(null));
  assert.ok(!isBotAgent('Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'));
  const saved = process.env.CLOUDFLARE_API_TOKEN; delete process.env.CLOUDFLARE_API_TOKEN;
  try { await recordEvent('visit', 'direct', 'uk'); } finally { if (saved !== undefined) process.env.CLOUDFLARE_API_TOKEN = saved; }
});
