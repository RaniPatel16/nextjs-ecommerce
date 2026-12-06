/**
 * Consistent server-side date-range boundaries (local server midnight & Monday start).
 */
export function getDashboardDateRanges(now = new Date()) {
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const yesterdayStart = new Date(todayStart);
  yesterdayStart.setDate(yesterdayStart.getDate() - 1);

  // Monday = 1, Sunday = 0 -> convert Sunday (0) to 7
  const dayOfWeek = todayStart.getDay() === 0 ? 7 : todayStart.getDay();
  const thisWeekStart = new Date(todayStart);
  thisWeekStart.setDate(thisWeekStart.getDate() - (dayOfWeek - 1));

  const lastWeekStart = new Date(thisWeekStart);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);

  return {
    now,
    todayStart,
    yesterdayStart,
    thisWeekStart,
    lastWeekStart,
  };
}
