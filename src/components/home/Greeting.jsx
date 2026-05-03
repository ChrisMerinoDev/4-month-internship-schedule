import React from 'react';

/**
 * Time-aware greeting. Shows Chris's name and the program tagline.
 */
export const Greeting = ({ now }) => {
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="mb-8">
      <div className="text-zinc-500 text-sm mb-1">{greeting},</div>
      <h1 className="text-4xl font-medium text-white mb-3">Chris</h1>
      <p className="text-zinc-400 text-lg">
        Ready to become the best version of yourself?
      </p>
    </div>
  );
};
