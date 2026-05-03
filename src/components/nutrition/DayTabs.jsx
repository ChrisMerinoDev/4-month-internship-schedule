import React from 'react';
import { DAYS_OF_WEEK, SHORT_DAYS } from '../../data/constants.js';

/**
 * 7-button day tab strip.
 * Highlights the currently-selected day; marks "today" with a blue dot.
 */
export const DayTabs = ({ selectedDay, onSelect, todayIndex }) => {
  return (
    <div className="flex gap-1 mb-6 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
      {DAYS_OF_WEEK.map((day, i) => (
        <button
          key={day}
          onClick={() => onSelect(i)}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors relative ${
            selectedDay === i
              ? 'bg-zinc-800 text-white'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          {SHORT_DAYS[i]}
          {todayIndex === i && (
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-500 rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
};
