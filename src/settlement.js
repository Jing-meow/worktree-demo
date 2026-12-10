import moment from 'moment';

const LEGACY_FORMATS = ['YYYY年MM月DD日', 'YYYY/MM/DD HH:mm', 'MM/DD/YYYY', moment.ISO_8601];

/**
 * 解析旧财务系统传入的多格式结算日期
 * @param {string} rawDate
 */
export function parseLegacyFinanceDate(rawDate) {
  return moment.utc(rawDate, LEGACY_FORMATS);
}

/**
 * 格式化结算批次标题
 * @param {string} batchNo
 * @param {string | Date} settledAt
 */
export function formatSettlementBatch(batchNo, settledAt) {
  return `批次 ${batchNo} (${moment.utc(settledAt).format('YYYY-MM-DD HH:mm')} UTC)`;
}
