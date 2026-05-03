/**
 * Visual style mapping for activity types.
 * Palette is drawn from iconic brand colors:
 *   - Spotify green for nutrition
 *   - Ferrari/Coca-Cola red for training
 *   - IBM blue for work
 *   - Stripe violet for rest
 *   - Deep indigo for sleep
 *   - Apple gold/amber for morning
 */

export const TYPE_STYLES = {
  meal:    { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-300', label: 'Nutrition' },
  workout: { bg: 'bg-rose-500/10',    border: 'border-rose-500/30',    text: 'text-rose-300',    label: 'Training' },
  work:    { bg: 'bg-sky-500/10',     border: 'border-sky-500/30',     text: 'text-sky-300',     label: 'Work' },
  rest:    { bg: 'bg-violet-500/10',  border: 'border-violet-500/30',  text: 'text-violet-300',  label: 'Rest' },
  sleep:   { bg: 'bg-indigo-500/10',  border: 'border-indigo-500/30',  text: 'text-indigo-300',  label: 'Sleep' },
  free:    { bg: 'bg-white/5',        border: 'border-white/10',       text: 'text-zinc-400',    label: 'Free time' },
  wake:    { bg: 'bg-amber-500/10',   border: 'border-amber-500/30',   text: 'text-amber-300',   label: 'Morning' },
  commute: { bg: 'bg-white/5',        border: 'border-white/10',       text: 'text-zinc-400',    label: 'Transit' },
};

export const getTypeStyle = (type) => TYPE_STYLES[type] || TYPE_STYLES.free;
