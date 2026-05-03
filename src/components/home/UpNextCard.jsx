import React from 'react';
import { ActivityIcon } from '../shared/ActivityIcon.jsx';
import { getTypeStyle } from '../../utils/typeStyles.js';
import { formatTime12h } from '../../utils/timeUtils.js';

export const UpNextCard = ({ activity }) => {
  if (!activity) return null;
  const style = getTypeStyle(activity.type);

  return (
    <div className="glass-card glass-card-hover rounded-xl p-4 transition-all">
      <div className="text-zinc-500 text-[11px] font-semibold uppercase tracking-[0.18em] mb-2">
        Up next
      </div>
      <div className="flex items-center gap-3">
        <div className={`${style.text} ${style.bg} w-9 h-9 rounded-lg flex items-center justify-center border ${style.border}`}>
          <ActivityIcon name={activity.icon} size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-medium truncate">{activity.title}</div>
          <div className="text-zinc-500 text-sm font-mono">{formatTime12h(activity.time)}</div>
        </div>
      </div>
    </div>
  );
};
