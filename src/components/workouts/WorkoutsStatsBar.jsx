import React from 'react';

/**
 * Two summary stat cards shown above the per-day workout grid.
 */
export const WorkoutsStatsBar = () => {
  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="text-zinc-500 text-xs uppercase tracking-wider mb-2">
          Weekly volume
        </div>
        <div className="text-2xl font-medium text-white">~3.5h gym</div>
        <div className="text-zinc-500 text-sm">+ ~75 min daily home movement</div>
      </div>
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Goal</div>
        <div className="text-2xl font-medium text-white">2–4 lbs muscle</div>
        <div className="text-zinc-500 text-sm">over 4 months</div>
      </div>
    </div>
  );
};
