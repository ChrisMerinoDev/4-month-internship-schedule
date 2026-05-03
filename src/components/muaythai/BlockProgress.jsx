import React from 'react';

const BLOCKS = [
  { num: 1, name: 'Foundations',       weeks: '1–4' },
  { num: 2, name: 'Combinations',      weeks: '5–8' },
  { num: 3, name: 'Power & Sharpness', weeks: '9–12' },
  { num: 4, name: 'Fight IQ',          weeks: '13–16' },
];

/**
 * Horizontal 4-card display showing the four program blocks.
 * Highlights the current block based on the active week.
 */
export const BlockProgress = ({ currentWeek }) => {
  const currentBlock = Math.ceil(currentWeek / 4);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
      {BLOCKS.map((block) => {
        const isCurrent = block.num === currentBlock;
        const isPast = block.num < currentBlock;
        return (
          <div
            key={block.num}
            className={`relative rounded-lg p-3 border overflow-hidden ${
              isCurrent
                ? 'bg-gradient-to-br from-rose-500/15 to-fuchsia-500/5 border-rose-500/40'
                : isPast
                ? 'glass-card opacity-50'
                : 'glass-card'
            }`}
          >
            {isCurrent && (
              <div className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-rose-500/20 blur-2xl" />
            )}
            <div
              className={`relative text-[10px] font-semibold uppercase tracking-[0.18em] mb-1 ${
                isCurrent ? 'text-rose-300' : 'text-zinc-500'
              }`}
            >
              Block {block.num}
            </div>
            <div className={`relative font-semibold text-sm tracking-tight ${isCurrent ? 'text-white' : 'text-zinc-300'}`}>
              {block.name}
            </div>
            <div className="relative text-zinc-500 text-xs mt-1 font-mono">Weeks {block.weeks}</div>
          </div>
        );
      })}
    </div>
  );
};
