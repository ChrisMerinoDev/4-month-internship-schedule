import React from 'react';

const REMINDERS = [
  "Light breakfast at 8am — banana + whey + toast. Don't go in heavy.",
  'Bag work 9–10am on a fresh nervous system — full 100% intensity',
  'Real refuel meal 10:00–10:45am between sessions (rice + protein + veg)',
  'Lift 11:00am–12:30pm. Done with everything by 1:30pm — afternoon free.',
  'Hydrate before, between, and after both sessions',
  'Wrap your hands. Always.',
];

export const SaturdayReminders = () => {
  return (
    <div className="mt-6 glass-card rounded-xl p-5">
      <div className="text-zinc-500 text-[11px] font-semibold uppercase tracking-[0.18em] mb-3">
        Reminders
      </div>
      <ul className="text-zinc-300 text-sm space-y-2">
        {REMINDERS.map((reminder, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="text-brand-400 mt-0.5">›</span>
            <span>{reminder}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
