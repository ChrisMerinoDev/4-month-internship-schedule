import React from 'react';

/**
 * Two summary stat cards shown above the per-day workout grid.
 */
export const WorkoutsStatsBar = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
      <div className="glass-card glass-card-hover rounded-xl p-4 transition-all">
        <div className="text-zinc-500 text-[11px] font-semibold uppercase tracking-[0.18em] mb-2">
          Weekly volume
        </div>
        <div className="text-xl sm:text-2xl font-semibold text-white tracking-tight">~3.5h gym</div>
        <div className="text-zinc-500 text-sm">+ ~75 min daily home movement</div>
      </div>
      <div className="glass-card glass-card-hover rounded-xl p-4 transition-all">
        <div className="text-zinc-500 text-[11px] font-semibold uppercase tracking-[0.18em] mb-2">Goal</div>
        <div className="text-xl sm:text-2xl font-semibold text-white tracking-tight">2–4 lbs muscle</div>
        <div className="text-zinc-500 text-sm">over 4 months</div>
      </div>
    </div>
  );
};
