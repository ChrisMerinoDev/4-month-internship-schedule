import React from 'react';

/**
 * Displays the current local time and date.
 * Uses the device's locale and timezone automatically.
 */
export const LocalTimeCard = ({ now }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
      <div className="text-zinc-500 text-xs uppercase tracking-wider mb-2">
        Local time
      </div>
      <div className="text-white font-mono text-xl">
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
