const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/**
 * Get the English weekday name for a date in the local timezone.
 * @param {Date | string | number} date
 * @returns {string}
 */
export function getWeekdayName(date) {
  const d = date instanceof Date ? date : new Date(date);
  return WEEKDAY_NAMES[d.getDay()];
}
