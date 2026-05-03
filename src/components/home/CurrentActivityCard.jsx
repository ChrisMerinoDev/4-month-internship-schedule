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
      <div className="glass-card rounded-2xl p-8 text-center">
        <div className="text-indigo-300/70 mb-3 flex justify-center">
          <Moon size={32} strokeWidth={1.75} />
        </div>
        <div className="text-zinc-200 font-medium">No scheduled activity right now</div>
        <div className="text-zinc-500 text-sm mt-1">Likely sleep time. Get rest.</div>
      </div>
    );
  }

  const style = getTypeStyle(activity.type);

  return (
    <div className={`relative ${style.bg} border ${style.border} rounded-2xl p-5 sm:p-6 overflow-hidden backdrop-blur-sm`}>
      {/* Soft accent glow in top-right corner */}
      <div className={`pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-40 ${style.bg}`} />

      <div className="relative flex flex-wrap items-start justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full bg-current ${style.text} now-indicator`} />
          <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${style.text}`}>
            Now · {style.label}
          </span>
        </div>
        <div className="text-zinc-400 text-xs sm:text-sm font-mono">
          {formatTime12h(activity.time)} – {formatTime12h(activity.endTime)}
        </div>
      </div>

      <div className="relative flex items-start gap-3 sm:gap-4">
        <div className={`${style.text} mt-1 flex-shrink-0`}>
          <ActivityIcon name={activity.icon} size={28} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 tracking-tight">{activity.title}</h3>
          {mealDetails && (
            <div className="mt-3 space-y-2">
              <p className="text-zinc-300">{mealDetails.description}</p>
              <div className="flex gap-4 text-xs text-zinc-400 pt-2 border-t border-white/10 font-mono">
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
