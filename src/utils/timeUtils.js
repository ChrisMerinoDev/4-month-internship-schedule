/**
 * Time utility functions.
 * All times in the app use 24-hour 'HH:MM' string format internally.
 */

/**
 * Converts 'HH:MM' string to total minutes since midnight.
 */
export const timeToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

/**
 * Formats 'HH:MM' string to 12-hour display ('2:30 PM').
 */
export const formatTime12h = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${m.toString().padStart(2, '0')} ${period}`;
};

/**
 * Returns true if `now` (Date) falls within the block's time range.
 */
export const isCurrentBlock = (block, now) => {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const start = timeToMinutes(block.time);
  const end = timeToMinutes(block.endTime);
  return nowMin >= start && nowMin < end;
};

/**
 * Returns true if the block has fully ended.
 */
export const isPastBlock = (block, now) => {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return timeToMinutes(block.endTime) < nowMin;
};
