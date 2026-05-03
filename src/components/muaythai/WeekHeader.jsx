import React from 'react';

/**
 * Banner shown above the rounds — week number, theme, and rationale.
 */
export const WeekHeader = ({ week, isCurrent }) => {
  return (
    <div className="bg-gradient-to-br from-orange-500/10 to-zinc-900 border border-orange-500/30 rounded-2xl p-6 mb-6">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium uppercase tracking-wider text-orange-400">
              Block {week.blockNum} · {week.block}
            </span>
            {isCurrent && (
              <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-medium">
                This week
              </span>
            )}
          </div>
          <h2 className="text-2xl font-medium text-white">
            Week {week.week}: {week.theme}
          </h2>
        </div>
      </div>
      <p className="text-zinc-300 leading-relaxed">{week.why}</p>
    </div>
  );
};
