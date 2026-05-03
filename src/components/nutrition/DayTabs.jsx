import React from 'react';
import { DAYS_OF_WEEK, SHORT_DAYS } from '../../data/constants.js';

/**
 * 7-button day tab strip.
 * Highlights the currently-selected day; marks "today" with a brand dot.
 */
export const DayTabs = ({ selectedDay, onSelect, todayIndex }) => {
  return (
    <div className="flex gap-1 mb-6 glass-card p-1 rounded-xl">
      {DAYS_OF_WEEK.map((day, i) => {
        const active = selectedDay === i;
        return (
          <button
            key={day}
            onClick={() => onSelect(i)}
            className={`flex-1 min-w-0 py-2 px-1 sm:px-3 rounded-lg text-xs sm:text-sm font-medium transition-all relative ${
              active
                ? 'bg-gradient-to-b from-brand-500/25 to-brand-600/15 text-white border border-brand-500/30 shadow-inner'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {SHORT_DAYS[i]}
            {todayIndex === i && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-brand-400 shadow-[0_0_6px_rgba(99,102,241,0.8)]" />
            )}
          </button>
        );
      })}
    </div>
  );
};
