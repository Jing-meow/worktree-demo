import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, formatDateTime, formatRelative } from '../src/format.js';
import { parseISODate } from '../src/parse.js';

test('formatDate formats YYYY-MM-DD', () => {
  assert.equal(formatDate(new Date(2026, 11, 9)), '2026-12-09');
});

test('formatDateTime formats YYYY-MM-DD HH:mm', () => {
  assert.equal(formatDateTime(new Date(2026, 11, 9, 14, 5)), '2026-12-09 14:05');
});

test('formatRelative formats past and future times', () => {
  const now = new Date('2026-12-09T12:00:00Z');

  assert.equal(formatRelative(now, now), 'now');
  assert.equal(formatRelative(new Date('2026-12-09T11:59:30Z'), now), '30 seconds ago');
  assert.equal(formatRelative(new Date('2026-12-09T11:55:00Z'), now), '5 minutes ago');
  assert.equal(formatRelative(new Date('2026-12-09T14:00:00Z'), now), 'in 2 hours');
  assert.equal(formatRelative(new Date('2026-12-08T12:00:00Z'), now), 'yesterday');
  assert.equal(formatRelative(new Date('2026-12-16T12:00:00Z'), now), 'next week');
});

test('formatRelative formats month and year differences', () => {
  const now = new Date('2026-12-09T12:00:00Z');

  assert.equal(formatRelative(new Date('2026-10-09T12:00:00Z'), now), '2 months ago');
  assert.equal(formatRelative(new Date('2027-12-09T12:00:00Z'), now), 'next year');
});

test('parseISODate parses valid YYYY-MM-DD', () => {
  const d = parseISODate('2026-12-09');
  assert.equal(formatDate(d), '2026-12-09');
});
