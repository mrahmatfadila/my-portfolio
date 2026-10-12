/**
 * Helper to calculate dynamic experience duration (LinkedIn style).
 * Automatically updates months and years whenever the calendar month changes.
 *
 * @param {number} startYear - e.g. 2024
 * @param {number} startMonth - 0-indexed (0 = Jan, 6 = Jul, 9 = Oct)
 * @param {string} startLabel - e.g. "Jul 2024"
 * @returns {string} e.g. "Jul 2024 - Present · 2 yrs 4 mos"
 */
export function getDynamicPresentPeriod(startYear = 2024, startMonth = 6, startLabel = "Jul 2024") {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();

  // Total months elapsed inclusive of the current month
  let totalMonths = (currentYear - startYear) * 12 + (currentMonth - startMonth) + 1;

  if (totalMonths < 1) totalMonths = 1;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  let durationText = "";
  if (years > 0) {
    durationText += `${years} yr${years > 1 ? "s" : ""}`;
  }
  if (months > 0) {
    durationText += `${years > 0 ? " " : ""}${months} mo${months > 1 ? "s" : ""}`;
  }
  if (!durationText) {
    durationText = "1 mo";
  }

  return `${startLabel} - Present · ${durationText}`;
}
