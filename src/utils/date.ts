/**
 * Local calendar date ('YYYY-MM-DD') in the browser's timezone, shifted by whole days.
 * `toISOString()` uses UTC, which in El Salvador (UTC-6) already shows tomorrow after 18:00.
 */
export function localDateStr(offsetDays = 0, from: Date = new Date()): string {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offsetDays);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}
