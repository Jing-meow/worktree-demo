/**
 * 购物车价格与满减计算（规则：满 100 减 20）
 */
export const FULL_REDUCTION_THRESHOLD = 100;
export const FULL_REDUCTION_AMOUNT = 20;

/**
 * 计算商品小计
 * @param {Array<{ name: string, price: number, quantity: number }>} items
 * @returns {number}
 */
export function calculateSubtotal(items) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }
  return items.reduce((sum, item) => {
    if (item.price < 0 || item.quantity < 0) {
      throw new RangeError('item price and quantity must be non-negative');
    }
    return sum + item.price * item.quantity;
  }, 0);
}

/**
 * 计算满减优惠与最终应付金额（满 100 减 20）
 * @param {Array<{ name: string, price: number, quantity: number }>} items
 */
export function calculateCartTotal(items) {
  const subtotal = calculateSubtotal(items);
  const discount = subtotal >= FULL_REDUCTION_THRESHOLD ? FULL_REDUCTION_AMOUNT : 0;
  const total = subtotal - discount;
  return {
    subtotal: Number(subtotal.toFixed(2)),
    discount,
    total: Number(total.toFixed(2)),
  };
}
