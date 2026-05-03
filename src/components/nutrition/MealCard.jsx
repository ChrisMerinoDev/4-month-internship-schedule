import React from 'react';
import { Utensils } from 'lucide-react';
import { formatTime12h } from '../../utils/timeUtils.js';

/**
 * Displays a single meal with time, calories, description, and macros.
 * Highlights when this meal is currently in progress.
 */
export const MealCard = ({ meal, isCurrent }) => {
  return (
    <div
      className={`relative rounded-xl p-5 transition-all overflow-hidden ${
        isCurrent
          ? 'bg-emerald-500/10 border border-emerald-500/30 shadow-glow-emerald'
          : 'glass-card glass-card-hover'
      }`}
    >
      {isCurrent && (
        <div className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-emerald-500/15 blur-3xl" />
      )}
      <div className="relative flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center border flex-shrink-0 ${
              isCurrent
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                : 'bg-white/5 text-zinc-300 border-white/10'
            }`}
          >
            <Utensils size={18} strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <h4 className="text-white font-semibold tracking-tight truncate">{meal.name}</h4>
            <div className="text-zinc-500 text-xs sm:text-sm font-mono">
              {formatTime12h(meal.time)} – {formatTime12h(meal.endTime)}
            </div>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-white font-semibold text-lg tracking-tight">{meal.calories}</div>
          <div className="text-zinc-500 text-[10px] uppercase tracking-[0.18em]">cal</div>
        </div>
      </div>
      <p className="relative text-zinc-300 text-sm mb-3">{meal.description}</p>
      <div className="relative text-xs text-zinc-400 pt-3 border-t border-white/10 font-mono">
        {meal.macros}
      </div>
    </div>
  );
};
