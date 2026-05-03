import React from 'react';
import { DAYS_OF_WEEK } from '../../data/constants.js';

/**
 * Header bar showing the selected day's label and total calorie count.
 */
export const DaySummaryHeader = ({ selectedDay, plan, totalCals }) => {
  return (
    <div className="glass-card rounded-xl p-4 mb-5 flex items-center justify-between">
      <div>
        <div className="text-emerald-300/80 text-[11px] font-semibold uppercase tracking-[0.18em] mb-1">
          {plan.label}
        </div>
        <div className="text-white font-semibold tracking-tight">{DAYS_OF_WEEK[selectedDay]}</div>
      </div>
      <div className="text-right">
        <div className="text-2xl sm:text-3xl font-semibold text-white tracking-tight font-mono">
          {totalCals.toLocaleString()}
        </div>
        <div className="text-zinc-500 text-[10px] uppercase tracking-[0.18em]">total cal</div>
      </div>
    </div>
  );
};
