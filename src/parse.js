/**
 * Parse a YYYY-MM-DD string into a local Date instance.
 * @param {string} input
 * @returns {Date}
 */
export function parseISODate(input) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(input).trim());
  if (!match) {
    throw new Error(`Invalid date string: ${input}`);
  }
  const [, y, m, d] = match;
  return new Date(Number(y), Number(m) - 1, Number(d));
}
