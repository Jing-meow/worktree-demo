import moment from 'moment';

/**
 * 格式化订单摘要与预计送达日期
 * @param {{ orderId: string, createdAt: string | Date, deliveryDays?: number }} order
 */
export function formatOrderSummary(order) {
  const deliveryDays = order.deliveryDays ?? 3;
  const created = moment.utc(order.createdAt);
  const eta = moment.utc(order.createdAt).add(deliveryDays, 'day');
  return {
    orderId: order.orderId,
    createdText: created.format('YYYY-MM-DD HH:mm'),
    etaDate: eta.format('YYYY-MM-DD'),
  };
}
