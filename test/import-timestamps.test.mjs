import test from 'node:test';
import assert from 'node:assert/strict';
import { createCard, dueCards, validateDeck } from '../src/scheduler.mjs';

const card = createCard({ id: 'sample', front: 'Question', back: 'Answer' }, '2026-12-01T12:00:00Z');

test('rejects imported dates that would be coerced or normalized', () => {
  for (const value of [null, 0, '2026-12-01', '2026-02-30T12:00:00.000Z']) {
    assert.throws(() => validateDeck([{ ...card, dueAt: value }]), TypeError);
  }
});

test('validates review timestamps too, while allowing never-reviewed cards', () => {
  for (const value of [false, '2026-12-01T12:00:00']) {
    assert.throws(() => validateDeck([{ ...card, lastReviewedAt: value }]), TypeError);
  }
  assert.doesNotThrow(() => validateDeck([card]));
});

test('keeps valid UTC backups with or without milliseconds sortable', () => {
  const earlier = { ...card, id: 'earlier', dueAt: '2026-12-01T11:00:00Z' };
  assert.deepEqual(dueCards([card, earlier], '2026-12-01T12:00:00Z').map(item => item.id), ['earlier', 'sample']);
});
