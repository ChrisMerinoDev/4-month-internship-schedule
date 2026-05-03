import React from 'react';
import { MapPin } from 'lucide-react';
import { formatTime12h } from '../../utils/timeUtils.js';

const WORKOUT_TYPE_STYLE = {
  gym:  { color: 'text-rose-300',   bg: 'bg-rose-500/10',   border: 'border-rose-500/30',   label: 'Gym session' },
  home: { color: 'text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-500/30', label: 'Home' },
  rest: { color: 'text-zinc-400',   bg: 'bg-white/5',       border: 'border-white/10',      label: 'Recovery' },
};

export const WorkoutDayCard = ({ day, workout, isToday }) => {
  const style = WORKOUT_TYPE_STYLE[workout.type];

  return (
    <div
      className={`relative rounded-xl p-5 ${style.bg} border overflow-hidden ${
        isToday ? 'border-brand-500/50 ring-1 ring-brand-500/30 shadow-glow-brand' : style.border
      }`}
    >
      {isToday && (
        <div className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-brand-500/15 blur-3xl" />
      )}
      <div className="relative flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-white font-semibold text-lg tracking-tight">{day}</span>
            {isToday && (
              <span className="text-[10px] bg-brand-500/20 text-brand-200 border border-brand-500/30 px-2 py-0.5 rounded-full font-semibold uppercase tracking-[0.15em]">
                Today
              </span>
            )}
          </div>
          <div className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${style.color}`}>
            {style.label}
          </div>
        </div>
        <div className="text-right text-zinc-400 text-sm font-mono">
          {formatTime12h(workout.time)}
        </div>
      </div>

      <h3 className="relative text-white font-semibold mb-1 tracking-tight">{workout.title}</h3>
      <div className="relative text-zinc-500 text-xs mb-3 flex items-center gap-1.5">
        <MapPin size={12} strokeWidth={1.75} /> {workout.location}
      </div>
      <p className="relative text-zinc-300 text-sm mb-4">{workout.description}</p>

      {workout.exercises.length > 0 && (
        <div className="relative space-y-2 pt-3 border-t border-white/10">
          {workout.exercises.map((ex, i) => (
            <div key={i} className="flex items-center justify-between text-sm">
              <span className="text-zinc-300">{ex.name}</span>
              <span className="text-zinc-500 font-mono text-xs">{ex.sets}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
