import React from 'react';
import { MapPin } from 'lucide-react';
import { formatTime12h } from '../../utils/timeUtils.js';

const WORKOUT_TYPE_STYLE = {
  gym:  { color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/30', label: 'Gym session' },
  home: { color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30', label: 'Home' },
  rest: { color: 'text-zinc-500',   bg: 'bg-zinc-800/50',   border: 'border-zinc-800',      label: 'Recovery' },
};

export const WorkoutDayCard = ({ day, workout, isToday }) => {
  const style = WORKOUT_TYPE_STYLE[workout.type];

  return (
    <div
      className={`rounded-xl p-5 ${style.bg} border ${
        isToday ? 'border-blue-500/40 ring-1 ring-blue-500/20' : style.border
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-white font-medium text-lg">{day}</span>
            {isToday && (
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-medium">
                Today
              </span>
            )}
          </div>
          <div className={`text-xs font-medium uppercase tracking-wider ${style.color}`}>
            {style.label}
          </div>
        </div>
        <div className="text-right text-zinc-500 text-sm font-mono">
          {formatTime12h(workout.time)}
        </div>
      </div>

      <h3 className="text-white font-medium mb-1">{workout.title}</h3>
      <div className="text-zinc-500 text-xs mb-3 flex items-center gap-1.5">
        <MapPin size={12} strokeWidth={1.75} /> {workout.location}
      </div>
      <p className="text-zinc-300 text-sm mb-4">{workout.description}</p>

      {workout.exercises.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-zinc-800">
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
