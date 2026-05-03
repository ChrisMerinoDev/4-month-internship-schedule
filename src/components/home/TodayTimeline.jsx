import React from 'react';
import { Calendar } from 'lucide-react';
import { ActivityIcon } from '../shared/ActivityIcon.jsx';
import { getTypeStyle } from '../../utils/typeStyles.js';
import { formatTime12h, isCurrentBlock, isPastBlock } from '../../utils/timeUtils.js';
import { DAYS_OF_WEEK } from '../../data/constants.js';

/**
 * Daily timeline. When viewing today, highlights the current block and fades
 * past blocks. When viewing another day, shows the full plan flat.
 */
export const TodayTimeline = ({ schedule, now, selectedDay, todayIndex }) => {
  const isToday = selectedDay === todayIndex;
  const dayName = DAYS_OF_WEEK[selectedDay];
  const heading = isToday ? "Today's timeline" : `${dayName}'s schedule`;

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 gap-2">
        <h3 className="text-white font-semibold flex items-center gap-2 tracking-tight">
          <Calendar size={18} strokeWidth={1.75} className="text-brand-300" />
          {heading}
        </h3>
        {!isToday && (
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-300">
            Upcoming
          </span>
        )}
      </div>
      <div className="space-y-1">
        {schedule.map((block, i) => (
          <TimelineRow
            key={i}
            block={block}
            now={now}
            highlightLive={isToday}
          />
        ))}
      </div>
    </div>
  );
};

const TimelineRow = ({ block, now, highlightLive }) => {
  const isCurrent = highlightLive && isCurrentBlock(block, now);
  const isPast = highlightLive && isPastBlock(block, now);
  const style = getTypeStyle(block.type);

  return (
    <div
      className={`flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-2.5 rounded-lg transition-all ${
        isCurrent
          ? `${style.bg} ${style.border} border`
          : isPast
          ? 'opacity-40'
          : 'hover:bg-white/5'
      }`}
    >
      <div className="text-[11px] sm:text-xs font-mono text-zinc-500 w-20 sm:w-24 flex-shrink-0">
        {formatTime12h(block.time)}
      </div>
      <div className={`${isCurrent ? style.text : 'text-zinc-500'} flex-shrink-0`}>
        <ActivityIcon name={block.icon} size={14} />
      </div>
      <div className={`text-sm flex-1 min-w-0 ${isCurrent ? 'text-white font-medium' : 'text-zinc-400'}`}>
        <span className="block truncate">{block.title}</span>
      </div>
      {isCurrent && (
        <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${style.text} flex-shrink-0`}>Now</span>
      )}
    </div>
  );
};
