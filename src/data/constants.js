/**
 * Shared constants used across the app.
 * Keep this file small and dependency-free.
 */

export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const PROGRAM_START_DATE = new Date('2026-05-06T00:00:00');
export const PROGRAM_END_DATE = new Date('2026-09-06T23:59:59');

/**
 * Maps day index (0 = Sunday) to its nutrition plan key.
 * Wednesday gets its own plan because it's a late-night training day.
 */
export const getDayPlanType = (dayIndex) => {
  if (dayIndex === 6) return 'saturday';
  if (dayIndex === 0) return 'sunday';
  if (dayIndex === 3) return 'trainingDay';
  return 'weekday';
};
