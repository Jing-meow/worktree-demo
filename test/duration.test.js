import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from '../src/duration.js';

test('formatDuration formats zero seconds', () => {
  assert.equal(formatDuration(0), '0s');
});

test('formatDuration formats seconds and minutes', () => {
  assert.equal(formatDuration(65), '1m 5s');
});

test('formatDuration formats hours, minutes, and seconds', () => {
  assert.equal(formatDuration(3661), '1h 1m 1s');
});

test('formatDuration omits zero-valued units', () => {
  assert.equal(formatDuration(3600), '1h');
  assert.equal(formatDuration(120), '2m');
});

test('formatDuration discards fractional seconds', () => {
  assert.equal(formatDuration(61.9), '1m 1s');
});

test('formatDuration rejects negative and non-finite durations', () => {
  assert.throws(() => formatDuration(-1), RangeError);
  assert.throws(() => formatDuration(Number.NaN), RangeError);
  assert.throws(() => formatDuration(Number.POSITIVE_INFINITY), RangeError);
});
