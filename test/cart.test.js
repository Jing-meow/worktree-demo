import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCartTotal } from '../src/cart.js';

test('calculateCartTotal applies no discount under 100', () => {
  const res = calculateCartTotal([
    { name: 'Notebook', price: 35, quantity: 2 },
  ]);
  assert.deepEqual(res, { subtotal: 70, discount: 0, total: 70 });
});

test('calculateCartTotal applies 20 off at exactly 100', () => {
  const res = calculateCartTotal([
    { name: 'Headphones', price: 100, quantity: 1 },
  ]);
  assert.deepEqual(res, { subtotal: 100, discount: 20, total: 80 });
});

test('calculateCartTotal applies 20 off above 100', () => {
  const res = calculateCartTotal([
    { name: 'Keyboard', price: 120, quantity: 1 },
  ]);
  assert.deepEqual(res, { subtotal: 120, discount: 20, total: 100 });
});

test('calculateCartTotal rejects negative prices', () => {
  assert.throws(
    () => calculateCartTotal([
      { name: 'Invalid', price: -10, quantity: 1 },
    ]),
    { name: 'RangeError', message: 'item price and quantity must be non-negative' },
  );
});

test('calculateCartTotal rejects negative quantities', () => {
  assert.throws(
    () => calculateCartTotal([
      { name: 'Invalid', price: 10, quantity: -1 },
    ]),
    { name: 'RangeError', message: 'item price and quantity must be non-negative' },
  );
});
