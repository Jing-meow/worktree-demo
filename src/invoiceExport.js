import moment from 'moment';

/**
 * 生成账单导出文件名
 * @param {string} prefix
 * @param {string | Date} exportedAt
 * @returns {string}
 */
export function buildExportFilename(prefix, exportedAt) {
  const stamp = moment.utc(exportedAt).format('YYYYMMDD-HHmm');
  return `${prefix}-${stamp}.csv`;
}

/**
 * 将账单数组导出为 CSV 文本
 * @param {Array<{ id: string, customer: string, amount: number, issuedAt: string | Date }>} invoices
 * @returns {string}
 */
export function exportInvoicesToCsv(invoices) {
  const header = 'id,customer,amount,issued_at';
  const rows = invoices.map((inv) => {
    const issued = moment.utc(inv.issuedAt).format('YYYY-MM-DD HH:mm');
    return `${inv.id},${inv.customer},${inv.amount.toFixed(2)},${issued}`;
  });
  return [header, ...rows].join('\n');
}
