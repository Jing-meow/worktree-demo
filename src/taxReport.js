import moment from 'moment';
import 'moment/locale/zh-cn.js';

/**
 * 获取财年季度与 ISO 周数标签
 * @param {string | Date} date
 */
export function getFiscalQuarterLabel(date) {
  const m = moment.utc(date);
  return `${m.format('YYYY')}-Q${m.quarter()} (${m.isoWeeksInYear()}w)`;
}

/**
 * 生成旧财务延时结算中文可读文案
 * @param {number} hours
 */
export function describeSettlementDelay(hours) {
  return moment.duration(hours, 'hours').locale('zh-cn').humanize();
}
