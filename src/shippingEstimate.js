import moment from 'moment';

/**
 * 估算物流送达窗口
 * @param {string | Date} shippedAt
 * @param {number} minDays
 * @param {number} maxDays
 */
export function estimateDeliveryWindow(shippedAt, minDays = 2, maxDays = 5) {
  const base = moment.utc(shippedAt);
  return {
    earliest: base.clone().add(minDays, 'days').format('YYYY-MM-DD'),
    latest: base.clone().add(maxDays, 'days').format('YYYY-MM-DD'),
  };
}

/**
 * 格式化出库时间戳
 * @param {string | Date} dispatchedAt
 */
export function formatDispatchTimestamp(dispatchedAt) {
  return moment.utc(dispatchedAt).format('YYYY/MM/DD HH:mm:ss');
}
