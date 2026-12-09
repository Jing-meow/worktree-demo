/**
 * Format a Date instance into YYYY-MM-DD.
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
  const d = date instanceof Date ? date : new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format a Date instance into YYYY-MM-DD HH:mm.
 * @param {Date} date
 * @returns {string}
 */
export function formatDateTime(date) {
  const d = date instanceof Date ? date : new Date(date);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${formatDate(d)} ${hours}:${minutes}`;
}

/**
 * Format a date relative to a reference date in English.
 * @param {Date} date
 * @param {Date} now
 * @returns {string}
 */
export function formatRelative(date, now = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const reference = now instanceof Date ? now : new Date(now);
  const difference = d.getTime() - reference.getTime();
  const absoluteDifference = Math.abs(difference);
  const second = 1000;
  const minute = 60 * second;
  const hour = 60 * minute;
  const day = 24 * hour;
  const units = [
    ['year', 365 * day],
    ['month', 30 * day],
    ['week', 7 * day],
    ['day', day],
    ['hour', hour],
    ['minute', minute],
    ['second', second],
  ];
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const [unit, milliseconds] = units.find(([, ms]) => absoluteDifference >= ms) ?? units[units.length - 1];

  return formatter.format(Math.trunc(difference / milliseconds), unit);
}
