/**
 * Barrel file for nutrition plans.
 * Maps the keys returned by getDayPlanType() to their plan objects.
 */

import { weekdayPlan } from './weekdayPlan.js';
import { trainingDayPlan } from './trainingDayPlan.js';
import { saturdayPlan } from './saturdayPlan.js';
import { sundayPlan } from './sundayPlan.js';

export const NUTRITION_PLAN = {
  weekday: weekdayPlan,
  trainingDay: trainingDayPlan,
  saturday: saturdayPlan,
  sunday: sundayPlan,
};
