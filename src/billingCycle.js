import moment from 'moment';

/**
 * 创建财务结账周期游标（旧财务批量回调直接原地修改该对象）
 * @param {string | Date} startIso
 */
export function createSettlementCursor(startIso) {
  return moment.utc(startIso);
}

/**
 * 原地向后推进结账游标天数
 * @param {import('moment').Moment} cursor
 * @param {number} days
 */
export function advanceCursorInPlace(cursor, days) {
  cursor.add(days, 'days');
  return cursor.format('YYYY-MM-DD');
}

/**
 * 获取账期起止日期范围
 * @param {string | Date} anchorDate
 */
export function getCycleRange(anchorDate) {
  const start = moment.utc(anchorDate).startOf('month').format('YYYY-MM-DD');
  const end = moment.utc(anchorDate).endOf('month').format('YYYY-MM-DD');
  return { start, end };
}
