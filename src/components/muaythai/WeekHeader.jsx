import React from 'react';

/**
 * Banner shown above the rounds — week number, theme, and rationale.
 */
export const WeekHeader = ({ week, isCurrent }) => {
  return (
    <div className="relative bg-gradient-to-br from-rose-500/15 via-fuchsia-500/8 to-transparent border border-rose-500/30 rounded-2xl p-5 sm:p-6 mb-6 overflow-hidden">
      <div className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-rose-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-fuchsia-500/10 blur-3xl" />

      <div className="relative flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-300">
              Block {week.blockNum} · {week.block}
            </span>
            {isCurrent && (
              <span className="text-[10px] bg-brand-500/20 text-brand-200 border border-brand-500/30 px-2 py-0.5 rounded-full font-semibold uppercase tracking-[0.15em]">
                This week
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
            Week {week.week}: {week.theme}
          </h2>
        </div>
      </div>
      <p className="relative text-zinc-300 leading-relaxed">{week.why}</p>
    </div>
  );
};
