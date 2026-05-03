import React from 'react';
import { DAYS_OF_WEEK } from '../../data/constants.js';

/**
 * Header bar showing the selected day's label and total calorie count.
 */
export const DaySummaryHeader = ({ selectedDay, plan, totalCals }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-5 flex items-center justify-between">
      <div>
        <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">
          {plan.label}
        </div>
        <div className="text-white font-medium">{DAYS_OF_WEEK[selectedDay]}</div>
      </div>
      <div className="text-right">
        <div className="text-2xl font-medium text-white">
          {totalCals.toLocaleString()}
        </div>
        <div className="text-zinc-500 text-xs">total cal</div>
      </div>
    </div>
  );
};
