/**
 * dates.js
 * ---------
 * Small date helpers shared by the calendar, availability heading, and booking
 * card. Dates are passed around as "M/D/YYYY" strings (e.g. "10/18/2026").
 */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function parseDate(str) {
  const [m, d, y] = str.split("/").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}

export function nightsBetween(checkIn, checkOut) {
  return Math.round((parseDate(checkOut) - parseDate(checkIn)) / 86400000);
}

// "10/18/2026" -> "18 Oct 2026"
export function prettyDate(str) {
  const d = parseDate(str);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
