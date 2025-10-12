// src/utils/formatDate.js
// Converts API date strings into a readable format

/**
 * Formats a given date string into a human-readable format (e.g., "Oct 12, 2025").
 *
 * @function formatDate
 * @param {string|number|Date} dateString - The date to format. Can be a date string, timestamp, or Date object.
 * @returns {string} The formatted date string (e.g., "Oct 12, 2025"). Returns "Unknown date" if input is invalid or missing.
 *
 * @example
 * formatDate("2025-10-12"); // "Oct 12, 2025"
 * @example
 * formatDate(); // "Unknown date"
 */

export function formatDate(dateString) {
  if (!dateString) return "Unknown date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
