import moment from 'moment';

/**
 * 生成月度对账单标题
 * @param {string} accountId
 * @param {string | Date} billingDate
 */
export function buildMonthlyStatementTitle(accountId, billingDate) {
  return `${accountId} · ${moment.utc(billingDate).format('YYYY年MM月')}对账单`;
}

/**
 * 计算对账单最晚付款日（次月 15 日）
 * @param {string | Date} billingDate
 */
export function getStatementDueDate(billingDate) {
  return moment.utc(billingDate).add(1, 'month').date(15).format('YYYY-MM-DD');
}
