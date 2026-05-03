/**
 * Visual style mapping for activity types.
 * Used by CurrentActivityCard, TodayTimeline, UpNextCard.
 */

export const TYPE_STYLES = {
  meal:    { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', label: 'Nutrition' },
  workout: { bg: 'bg-orange-500/10',  border: 'border-orange-500/30',  text: 'text-orange-400',  label: 'Training' },
  work:    { bg: 'bg-blue-500/10',    border: 'border-blue-500/30',    text: 'text-blue-400',    label: 'Work' },
  rest:    { bg: 'bg-purple-500/10',  border: 'border-purple-500/30',  text: 'text-purple-400',  label: 'Rest' },
  sleep:   { bg: 'bg-indigo-500/10',  border: 'border-indigo-500/30',  text: 'text-indigo-400',  label: 'Sleep' },
  free:    { bg: 'bg-zinc-700/30',    border: 'border-zinc-700',       text: 'text-zinc-400',    label: 'Free time' },
  wake:    { bg: 'bg-amber-500/10',   border: 'border-amber-500/30',   text: 'text-amber-400',   label: 'Morning' },
  commute: { bg: 'bg-zinc-700/30',    border: 'border-zinc-700',       text: 'text-zinc-400',    label: 'Transit' },
};

export const getTypeStyle = (type) => TYPE_STYLES[type] || TYPE_STYLES.free;
