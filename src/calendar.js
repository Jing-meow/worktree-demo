/**
 * Get the calendar quarter for a date.
 * @param {Date} date
 * @returns {number}
 */
export function getQuarter(date) {
  const d = date instanceof Date ? date : new Date(date);
  return Math.floor(d.getMonth() / 3) + 1;
}

/**
 * Check whether a date falls on a Saturday or Sunday.
 * @param {Date} date
 * @returns {boolean}
 */
export function isWeekend(date) {
  const d = date instanceof Date ? date : new Date(date);
  const day = d.getDay();
  return day === 0 || day === 6;
}
