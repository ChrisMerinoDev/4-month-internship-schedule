import React from 'react';

/**
 * Time-aware greeting. Shows Chris's name and the program tagline.
 */
export const Greeting = ({ now }) => {
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="mb-6 sm:mb-8">
      <div className="text-zinc-500 text-sm mb-1 tracking-wide">{greeting},</div>
      <h1 className="text-3xl sm:text-5xl font-semibold mb-2 sm:mb-3 tracking-tight">
        <span className="brand-text">Chris</span>
      </h1>
      <p className="text-zinc-400 text-base sm:text-lg">
        Ready to become the best version of yourself?
      </p>
    </div>
  );
};
