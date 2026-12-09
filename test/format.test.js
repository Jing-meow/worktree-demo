import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, formatDateTime } from '../src/format.js';
import { parseISODate } from '../src/parse.js';

test('formatDate formats YYYY-MM-DD', () => {
  assert.equal(formatDate(new Date(2026, 11, 9)), '2026-12-09');
});

test('formatDateTime formats YYYY-MM-DD HH:mm', () => {
  assert.equal(formatDateTime(new Date(2026, 11, 9, 14, 5)), '2026-12-09 14:05');
});

test('parseISODate parses valid YYYY-MM-DD', () => {
  const d = parseISODate('2026-12-09');
  assert.equal(formatDate(d), '2026-12-09');
});
