/**
 * Picks the correct schedule builder based on the day of week.
 * Index: 0 = Sunday, 6 = Saturday.
 */

import { WORKOUT_PLAN } from '../workoutPlan.js';
import { DAYS_OF_WEEK } from '../constants.js';
import { buildWeekdaySchedule } from './weekdaySchedule.js';
import { buildWednesdaySchedule } from './wednesdaySchedule.js';
import { buildSaturdaySchedule } from './saturdaySchedule.js';
import { buildSundaySchedule } from './sundaySchedule.js';

export const buildDailySchedule = (dayIndex) => {
  const dayName = DAYS_OF_WEEK[dayIndex];
  const workout = WORKOUT_PLAN[dayName];

  if (dayIndex === 6) return buildSaturdaySchedule();
  if (dayIndex === 0) return buildSundaySchedule(workout);
  if (dayIndex === 3) return buildWednesdaySchedule(workout);
  return buildWeekdaySchedule(workout);
};
