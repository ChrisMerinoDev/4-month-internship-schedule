/**
 * Helpers for finding the right block in a daily schedule.
 */

import { isCurrentBlock, timeToMinutes } from './timeUtils.js';

/**
 * Finds the block currently in progress.
 */
export const findCurrentActivity = (schedule, now) => {
  return schedule.find((block) => isCurrentBlock(block, now));
};

/**
 * Finds the next upcoming block.
 */
export const findNextActivity = (schedule, now) => {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return schedule.find((block) => timeToMinutes(block.time) > nowMin);
};
