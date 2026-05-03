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
      className={`rounded-xl p-5 transition-all ${
        isCurrent
          ? 'bg-emerald-500/10 border border-emerald-500/30'
          : 'bg-zinc-900 border border-zinc-800'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isCurrent
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-zinc-800 text-zinc-400'
            }`}
          >
            <Utensils size={18} strokeWidth={1.75} />
          </div>
          <div>
            <h4 className="text-white font-medium">{meal.name}</h4>
            <div className="text-zinc-500 text-sm font-mono">
              {formatTime12h(meal.time)} – {formatTime12h(meal.endTime)}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-white font-medium">{meal.calories}</div>
          <div className="text-zinc-500 text-xs">cal</div>
        </div>
      </div>
      <p className="text-zinc-300 text-sm mb-3">{meal.description}</p>
      <div className="text-xs text-zinc-500 pt-3 border-t border-zinc-800 font-mono">
        {meal.macros}
      </div>
    </div>
  );
};
