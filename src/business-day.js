import { isWeekend } from './calendar.js';

/**
 * Add business days to a date without modifying the original date.
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
export function addBusinessDays(date, days) {
  const result = new Date(date instanceof Date ? date.getTime() : date);
  let remaining = Math.trunc(days);
  const step = remaining < 0 ? -1 : 1;

  while (remaining !== 0) {
    result.setDate(result.getDate() + step);
    if (!isWeekend(result)) {
      remaining -= step;
    }
  }

  return result;
}
