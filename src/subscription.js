import moment from 'moment';

/**
 * 计算下一次续费日期
 * @param {string | Date} startedAt
 * @param {number} months
 */
export function getNextRenewalDate(startedAt, months = 1) {
  return moment.utc(startedAt).add(months, 'months').format('YYYY-MM-DD');
}

/**
 * 检查试用期是否已结束
 * @param {string | Date} trialEndsAt
 * @param {string | Date} now
 */
export function isTrialExpired(trialEndsAt, now) {
  return moment.utc(now).isAfter(moment.utc(trialEndsAt));
}
