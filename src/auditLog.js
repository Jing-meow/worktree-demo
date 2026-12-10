import moment from 'moment';

/**
 * 格式化操作审计日志行
 * @param {{ actor: string, action: string, at: string | Date }} entry
 */
export function formatAuditEntry(entry) {
  return `[${moment.utc(entry.at).format('YYYY-MM-DD HH:mm:ss')}Z] ${entry.actor}: ${entry.action}`;
}

/**
 * 判断审计事件是否在最近 N 分钟内发生
 * @param {string | Date} eventAt
 * @param {string | Date} now
 * @param {number} minutes
 */
export function isRecentAuditEvent(eventAt, now, minutes = 30) {
  return moment.utc(now).diff(moment.utc(eventAt), 'minutes') <= minutes;
}
