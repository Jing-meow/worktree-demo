import test from 'node:test';
import assert from 'node:assert/strict';
import { formatOrderSummary } from '../src/orderSummary.js';
import { isCouponActive, formatCouponExpiry } from '../src/coupon.js';
import { formatReceiptLine, getBillingCycle } from '../src/receipt.js';

test('formatOrderSummary formats createdAt and ETA', () => {
  const summary = formatOrderSummary({
    orderId: 'ORD-2026-01',
    createdAt: '2026-12-10T10:15:00Z',
    deliveryDays: 3,
  });
  assert.deepEqual(summary, {
    orderId: 'ORD-2026-01',
    createdText: '2026-12-10 10:15',
    etaDate: '2026-12-13',
  });
});

test('coupon helpers validate and format expiration', () => {
  const coupon = { code: 'WINTER20', expiresAt: '2026-12-31T23:59:59Z' };
  assert.equal(isCouponActive(coupon, '2026-12-10T12:00:00Z'), true);
  assert.equal(isCouponActive(coupon, '2027-01-01T00:00:00Z'), false);
  assert.equal(formatCouponExpiry(coupon), 'WINTER20 有效期至 2026/12/31');
});

test('receipt helpers format line and billing cycle', () => {
  assert.equal(
    formatReceiptLine({ receiptNo: 'RC-99', paidAt: '2026-12-10T14:20:30Z', amount: 199.9 }),
    '[2026-12-10 14:20:30] Receipt RC-99 - ¥199.90'
  );
  assert.equal(getBillingCycle('2026-12-10T14:20:30Z'), '2026-12');
});
