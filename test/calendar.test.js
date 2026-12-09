import test from 'node:test';
import assert from 'node:assert/strict';
import { getQuarter, isWeekend } from '../src/calendar.js';
import { addBusinessDays } from '../src/business-day.js';

test('getQuarter returns the calendar quarter', () => {
  assert.equal(getQuarter(new Date(2026, 0, 1)), 1);
  assert.equal(getQuarter(new Date(2026, 3, 1)), 2);
  assert.equal(getQuarter(new Date(2026, 6, 1)), 3);
  assert.equal(getQuarter(new Date(2026, 9, 1)), 4);
});

test('isWeekend identifies Saturdays and Sundays', () => {
  assert.equal(isWeekend(new Date(2026, 11, 12)), true);
  assert.equal(isWeekend(new Date(2026, 11, 13)), true);
  assert.equal(isWeekend(new Date(2026, 11, 9)), false);
});

test('addBusinessDays skips weekends when moving forward', () => {
  const result = addBusinessDays(new Date(2026, 11, 11, 14, 30), 1);
  assert.equal(result.getFullYear(), 2026);
  assert.equal(result.getMonth(), 11);
  assert.equal(result.getDate(), 14);
  assert.equal(result.getHours(), 14);
  assert.equal(result.getMinutes(), 30);
});

test('addBusinessDays skips weekends when moving backward', () => {
  const result = addBusinessDays(new Date(2026, 11, 14), -1);
  assert.equal(result.getDate(), 11);
});

test('addBusinessDays counts multiple business days', () => {
  const result = addBusinessDays(new Date(2026, 11, 9), 5);
  assert.equal(result.getDate(), 16);
});

test('addBusinessDays does not modify the original date', () => {
  const original = new Date(2026, 11, 11);
  addBusinessDays(original, 1);
  assert.equal(original.getDate(), 11);
});

test('addBusinessDays returns a copy when adding zero days', () => {
  const original = new Date(2026, 11, 12);
  const result = addBusinessDays(original, 0);
  assert.notEqual(result, original);
  assert.equal(result.getTime(), original.getTime());
});
