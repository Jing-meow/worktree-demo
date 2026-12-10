import moment from 'moment';

/**
 * 生成账单收据打印行
 * @param {{ receiptNo: string, paidAt: string | Date, amount: number }} receipt
 * @returns {string}
 */
export function formatReceiptLine(receipt) {
  const timeStr = moment.utc(receipt.paidAt).format('YYYY-MM-DD HH:mm:ss');
  return `[${timeStr}] Receipt ${receipt.receiptNo} - ¥${receipt.amount.toFixed(2)}`;
}

/**
 * 返回账单所属月度周期
 * @param {string | Date} paidAt
 * @returns {string}
 */
export function getBillingCycle(paidAt) {
  return moment.utc(paidAt).format('YYYY-MM');
}
