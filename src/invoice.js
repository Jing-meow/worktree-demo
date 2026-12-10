import moment from 'moment';

/**
 * 计算并格式化账单金额（存在浮点精度展示缺陷：未做 toFixed(2) 与千分位处理）
 * @param {number[]} amounts
 * @param {string} [currency='¥']
 * @returns {string}
 */
export function formatInvoiceTotal(amounts, currency = '¥') {
  const sum = amounts.reduce((acc, value) => acc + value, 0);
  // BUG: 浮点数直接相加拼接，例如 [0.1, 0.2] 会返回 "¥0.30000000000000004"
  return `${currency}${sum}`;
}

/**
 * 格式化账单开票日期
 * @param {string | Date} date
 * @returns {string}
 */
export function formatInvoiceDate(date) {
  return moment.utc(date).format('YYYY-MM-DD');
}

/**
 * 生成账单标题
 * @param {string} invoiceNo
 * @param {string | Date} issuedAt
 * @returns {string}
 */
export function buildInvoiceHeader(invoiceNo, issuedAt) {
  const dateStr = formatInvoiceDate(issuedAt);
  return `Invoice #${invoiceNo} (${dateStr})`;
}
