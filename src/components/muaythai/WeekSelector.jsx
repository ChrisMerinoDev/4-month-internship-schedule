import React from 'react';
import { MUAY_THAI_PROGRAM } from '../../data/muaythai/index.js';

/**
 * 16-cell grid of week buttons. Highlights selected, current, and past weeks.
 */
export const WeekSelector = ({ selectedWeek, onSelect, currentWeek }) => {
  return (
    <div className="mb-6">
      <div className="text-zinc-500 text-[11px] font-semibold uppercase tracking-[0.18em] mb-2">
        Select week
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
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
  const className = `relative aspect-square rounded-lg text-sm font-semibold transition-all ${
    isSelected
      ? 'bg-gradient-to-br from-rose-500/25 to-fuchsia-500/15 border border-rose-500/50 text-rose-100 shadow-glow-rose'
      : isCurrent
      ? 'bg-brand-500/10 border border-brand-500/40 text-brand-200'
      : isPast
      ? 'glass-card text-zinc-600'
      : 'glass-card glass-card-hover text-zinc-400 hover:text-white'
  }`;

  return (
    <button onClick={onClick} className={className}>
      {week}
      {isCurrent && !isSelected && (
        <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-brand-400 rounded-full shadow-[0_0_6px_rgba(99,102,241,0.8)]" />
      )}
    </button>
  );
};
