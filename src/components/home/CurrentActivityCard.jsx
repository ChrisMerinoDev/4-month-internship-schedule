import React from 'react';
import { Moon } from 'lucide-react';
import { ActivityIcon } from '../shared/ActivityIcon.jsx';
import { getTypeStyle } from '../../utils/typeStyles.js';
import { formatTime12h } from '../../utils/timeUtils.js';

/**
 * Hero card on the home page showing the current activity.
 * Renders a fallback "no activity" state at night.
 */
export const CurrentActivityCard = ({ activity, mealDetails }) => {
  if (!activity) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center">
        <div className="text-zinc-500 mb-2 flex justify-center">
          <Moon size={32} strokeWidth={1.75} />
        </div>
        <div className="text-zinc-300 font-medium">No scheduled activity right now</div>
        <div className="text-zinc-500 text-sm mt-1">Likely sleep time. Get rest.</div>
      </div>
    );
  }

  const style = getTypeStyle(activity.type);

  return (
    <div className={`${style.bg} border ${style.border} rounded-2xl p-6 relative overflow-hidden`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full bg-current ${style.text} now-indicator`} />
          <span className={`text-xs font-medium uppercase tracking-wider ${style.text}`}>
            Now · {style.label}
          </span>
        </div>
        <div className="text-zinc-500 text-sm font-mono">
          {formatTime12h(activity.time)} – {formatTime12h(activity.endTime)}
        </div>
      </div>

      <div className="flex items-start gap-4">
        <div className={`${style.text} mt-1 flex-shrink-0`}>
          <ActivityIcon name={activity.icon} size={28} />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-medium text-white mb-2">{activity.title}</h3>
          {mealDetails && (
            <div className="mt-3 space-y-2">
              <p className="text-zinc-300">{mealDetails.description}</p>
              <div className="flex gap-4 text-xs text-zinc-500 pt-2 border-t border-zinc-800">
                <span>{mealDetails.calories} cal</span>
                <span>{mealDetails.macros}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
