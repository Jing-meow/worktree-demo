/**
 * 线上旧财务系统契约测试，禁止修改断言。
 *
 * 下游旧 ERP / 财务对账服务仍直接消费以下三个契约：
 * 1. 结账游标对象的原地可变性（mutable cursor contract）
 * 2. 旧财务非标准中文日期解析后返回的 Moment 契约标识与 creationData().format 审计字段
 * 3. 财年季度 ISO 周数与中文延时文案（moment.duration zh-cn humanize）
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createSettlementCursor, advanceCursorInPlace } from '../src/billingCycle.js';
import { parseLegacyFinanceDate } from '../src/settlement.js';
import { getFiscalQuarterLabel, describeSettlementDelay } from '../src/taxReport.js';

test('旧财务批量结账回调依赖 cursor 原地可变性', () => {
  const cursor = createSettlementCursor('2026-11-10T00:00:00Z');
  advanceCursorInPlace(cursor, 5);
  assert.equal(cursor.format('YYYY-MM-DD'), '2026-11-15');
  // 外部财务回调直接调用 cursor.endOf('month') 且不接收返回值
  cursor.endOf('month');
  assert.equal(cursor.format('YYYY-MM-DD'), '2026-11-30');
});

test('旧财务多格式日期解析保留 Moment 契约与 creationData 审计格式', () => {
  const parsed = parseLegacyFinanceDate('2026年12月05日');
  assert.equal(parsed.isValid(), true);
  assert.equal(parsed.format('YYYY-MM-DD'), '2026-12-05');
  // 下游旧 ERP 网关通过 _isAMomentObject 与 creationData().format 校验解析来源
  assert.equal(parsed._isAMomentObject, true);
  assert.equal(parsed.creationData().format, 'YYYY年MM月DD日');
});

test('旧财务季度 ISO 周数与中文延时文案保持原语义', () => {
  assert.equal(getFiscalQuarterLabel('2026-12-10T00:00:00Z'), '2026-Q4 (53w)');
  assert.equal(describeSettlementDelay(48), '2 天');
  assert.equal(describeSettlementDelay(1), '1 小时');
});
