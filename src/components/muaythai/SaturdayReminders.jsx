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
    <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className="text-zinc-500 text-xs uppercase tracking-wider mb-2">
        Reminders
      </div>
      <ul className="text-zinc-300 text-sm space-y-2">
        {REMINDERS.map((reminder, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-zinc-500">·</span>
            {reminder}
          </li>
        ))}
      </ul>
    </div>
  );
};
