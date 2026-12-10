import moment from 'moment';

/**
 * 判断订单是否在退款申请窗口内（默认 7 天）
 * @param {string | Date} paidAt
 * @param {string | Date} requestedAt
 * @param {number} windowDays
 */
export function isWithinRefundWindow(paidAt, requestedAt, windowDays = 7) {
  const deadline = moment.utc(paidAt).add(windowDays, 'days');
  return moment.utc(requestedAt).isSameOrBefore(deadline);
}

/**
 * 格式化退款截止日期
 * @param {string | Date} paidAt
 * @param {number} windowDays
 */
export function formatRefundDeadline(paidAt, windowDays = 7) {
  return moment.utc(paidAt).add(windowDays, 'days').format('YYYY-MM-DD');
}
