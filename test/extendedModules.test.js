import test from 'node:test';
import assert from 'node:assert/strict';
import { getCycleRange } from '../src/billingCycle.js';
import { formatSettlementBatch } from '../src/settlement.js';
import { isWithinRefundWindow, formatRefundDeadline } from '../src/refund.js';
import { estimateDeliveryWindow, formatDispatchTimestamp } from '../src/shippingEstimate.js';
import { buildMonthlyStatementTitle, getStatementDueDate } from '../src/statement.js';
import { getNextRenewalDate, isTrialExpired } from '../src/subscription.js';
import { formatAuditEntry, isRecentAuditEvent } from '../src/auditLog.js';

test('billingCycle and settlement helpers format dates cleanly', () => {
  assert.deepEqual(getCycleRange('2026-11-15T00:00:00Z'), {
    start: '2026-11-01',
    end: '2026-11-30',
  });
  assert.equal(
    formatSettlementBatch('B-202612', '2026-12-10T08:30:00Z'),
    '批次 B-202612 (2026-12-10 08:30 UTC)'
  );
});

test('refund and shippingEstimate helpers compute date windows', () => {
  assert.equal(isWithinRefundWindow('2026-12-01T00:00:00Z', '2026-12-07T00:00:00Z'), true);
  assert.equal(isWithinRefundWindow('2026-12-01T00:00:00Z', '2026-12-10T00:00:00Z'), false);
  assert.equal(formatRefundDeadline('2026-12-01T00:00:00Z'), '2026-12-08');
  assert.deepEqual(estimateDeliveryWindow('2026-12-10T09:00:00Z', 2, 4), {
    earliest: '2026-12-12',
    latest: '2026-12-14',
  });
  assert.equal(formatDispatchTimestamp('2026-12-10T09:05:06Z'), '2026/12/10 09:05:06');
});

test('statement, subscription and auditLog helpers work consistently', () => {
  assert.equal(buildMonthlyStatementTitle('ACC-01', '2026-11-20T00:00:00Z'), 'ACC-01 · 2026年11月对账单');
  assert.equal(getStatementDueDate('2026-11-20T00:00:00Z'), '2026-12-15');
  assert.equal(getNextRenewalDate('2026-12-10T00:00:00Z', 3), '2027-03-10');
  assert.equal(isTrialExpired('2026-12-01T00:00:00Z', '2026-12-10T00:00:00Z'), true);
  assert.equal(
    formatAuditEntry({ actor: 'system', action: 'export', at: '2026-12-10T10:00:00Z' }),
    '[2026-12-10 10:00:00Z] system: export'
  );
  assert.equal(isRecentAuditEvent('2026-12-10T10:00:00Z', '2026-12-10T10:20:00Z', 30), true);
});
