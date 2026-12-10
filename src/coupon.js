import moment from 'moment';

/**
 * 检查优惠券在指定时间是否仍在有效期内
 * @param {{ code: string, expiresAt: string | Date }} coupon
 * @param {string | Date} now
 * @returns {boolean}
 */
export function isCouponActive(coupon, now) {
  return moment.utc(now).isBefore(moment.utc(coupon.expiresAt));
}

/**
 * 格式化优惠券到期说明
 * @param {{ code: string, expiresAt: string | Date }} coupon
 * @returns {string}
 */
export function formatCouponExpiry(coupon) {
  return `${coupon.code} 有效期至 ${moment.utc(coupon.expiresAt).format('YYYY/MM/DD')}`;
}
