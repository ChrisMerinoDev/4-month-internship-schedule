import React from 'react';
import { MUAY_THAI_PROGRAM } from '../../data/muaythai/index.js';

/**
 * 16-cell grid of week buttons. Highlights selected, current, and past weeks.
 */
export const WeekSelector = ({ selectedWeek, onSelect, currentWeek }) => {
  return (
    <div className="mb-6">
      <div className="text-zinc-500 text-xs uppercase tracking-wider mb-2">
        Select week
      </div>
      <div className="grid grid-cols-8 gap-1.5">
        {MUAY_THAI_PROGRAM.map((w) => (
          <WeekButton
            key={w.week}
            week={w.week}
            isSelected={selectedWeek === w.week}
            isCurrent={currentWeek === w.week}
            isPast={currentWeek > w.week}
            onClick={() => onSelect(w.week)}
          />
        ))}
      </div>
    </div>
  );
};

const WeekButton = ({ week, isSelected, isCurrent, isPast, onClick }) => {
  const className = `relative aspect-square rounded-lg text-sm font-medium transition-all ${
    isSelected
      ? 'bg-orange-500/20 border border-orange-500/50 text-orange-300'
      : isCurrent
      ? 'bg-blue-500/10 border border-blue-500/40 text-blue-300'
      : isPast
      ? 'bg-zinc-900 border border-zinc-800 text-zinc-600'
      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
  }`;

  return (
    <button onClick={onClick} className={className}>
      {week}
      {isCurrent && !isSelected && (
        <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-400 rounded-full" />
      )}
    </button>
  );
};
