import React from 'react';
import { ActivityIcon } from '../shared/ActivityIcon.jsx';
import { getTypeStyle } from '../../utils/typeStyles.js';
import { formatTime12h } from '../../utils/timeUtils.js';

export const UpNextCard = ({ activity }) => {
  if (!activity) return null;
  const style = getTypeStyle(activity.type);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
      <div className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Up next</div>
      <div className="flex items-center gap-3">
        <div className={style.text}>
          <ActivityIcon name={activity.icon} size={20} />
        </div>
        <div className="flex-1">
          <div className="text-white font-medium">{activity.title}</div>
          <div className="text-zinc-500 text-sm">{formatTime12h(activity.time)}</div>
        </div>
      </div>
    </div>
  );
};
