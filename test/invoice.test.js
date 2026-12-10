import test from 'node:test';
import assert from 'node:assert/strict';
import { formatInvoiceTotal, formatInvoiceDate, buildInvoiceHeader } from '../src/invoice.js';

test('formatInvoiceTotal sums integer amounts', () => {
  assert.equal(formatInvoiceTotal([120, 80]), '¥200');
});

test('formatInvoiceDate and buildInvoiceHeader format UTC dates', () => {
  assert.equal(formatInvoiceDate('2026-12-10T08:30:00Z'), '2026-12-10');
  assert.equal(buildInvoiceHeader('INV-1001', '2026-12-10T08:30:00Z'), 'Invoice #INV-1001 (2026-12-10)');
});
