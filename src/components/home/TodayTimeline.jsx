import React from 'react';
import { Calendar } from 'lucide-react';
import { ActivityIcon } from '../shared/ActivityIcon.jsx';
import { getTypeStyle } from '../../utils/typeStyles.js';
import { formatTime12h, isCurrentBlock, isPastBlock } from '../../utils/timeUtils.js';

/**
 * Full daily timeline. Highlights the current block, fades past blocks.
 */
export const TodayTimeline = ({ schedule, now }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <h3 className="text-white font-medium mb-4 flex items-center gap-2">
        <Calendar size={18} strokeWidth={1.75} />
        Today's timeline
      </h3>
      <div className="space-y-1">
        {schedule.map((block, i) => (
          <TimelineRow key={i} block={block} now={now} />
        ))}
      </div>
    </div>
  );
};

const TimelineRow = ({ block, now }) => {
  const isCurrent = isCurrentBlock(block, now);
  const isPast = isPastBlock(block, now);
  const style = getTypeStyle(block.type);

  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
        isCurrent
          ? `${style.bg} ${style.border} border`
          : isPast
          ? 'opacity-40'
          : 'hover:bg-zinc-800/50'
      }`}
    >
      <div className="text-xs font-mono text-zinc-500 w-24 flex-shrink-0">
        {formatTime12h(block.time)}
      </div>
      <div className={`${isCurrent ? style.text : 'text-zinc-500'} flex-shrink-0`}>
        <ActivityIcon name={block.icon} size={14} />
      </div>
      <div className={`text-sm flex-1 ${isCurrent ? 'text-white font-medium' : 'text-zinc-400'}`}>
        {block.title}
      </div>
      {isCurrent && (
        <span className={`text-xs font-medium ${style.text}`}>Now</span>
      )}
    </div>
  );
};
