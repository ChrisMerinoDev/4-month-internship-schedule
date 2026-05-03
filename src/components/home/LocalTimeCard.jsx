import React from 'react';

/**
 * Displays the current local time and date.
 * Uses the device's locale and timezone automatically.
 */
export const LocalTimeCard = ({ now }) => {
  return (
    <div className="glass-card glass-card-hover rounded-xl p-4 transition-all">
      <div className="text-zinc-500 text-[11px] font-semibold uppercase tracking-[0.18em] mb-2">
        Local time
      </div>
      <div className="text-white font-mono text-2xl tracking-tight">
        {now.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })}
      </div>
      <div className="text-zinc-500 text-xs mt-1">
        {now.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        })}
      </div>
    </div>
  );
};
