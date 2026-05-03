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
    <div className="grid grid-cols-4 gap-2 mb-6">
      {BLOCKS.map((block) => {
        const isCurrent = block.num === currentBlock;
        const isPast = block.num < currentBlock;
        return (
          <div
            key={block.num}
            className={`rounded-lg p-3 border ${
              isCurrent
                ? 'bg-orange-500/10 border-orange-500/40'
                : isPast
                ? 'bg-zinc-900 border-zinc-800 opacity-60'
                : 'bg-zinc-900 border-zinc-800'
            }`}
          >
            <div
              className={`text-xs uppercase tracking-wider mb-1 ${
                isCurrent ? 'text-orange-400' : 'text-zinc-500'
              }`}
            >
              Block {block.num}
            </div>
            <div className={`font-medium text-sm ${isCurrent ? 'text-white' : 'text-zinc-300'}`}>
              {block.name}
            </div>
            <div className="text-zinc-500 text-xs mt-1">Weeks {block.weeks}</div>
          </div>
        );
      })}
    </div>
  );
};
