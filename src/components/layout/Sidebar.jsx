import React from 'react';
import { Home, Utensils, Dumbbell, Flame } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home',     label: 'Home',      Icon: Home },
  { id: 'nutrition', label: 'Nutrition', Icon: Utensils },
  { id: 'workouts', label: 'Workouts',  Icon: Dumbbell },
  { id: 'muaythai', label: 'Muay Thai', Icon: Flame },
];

export const Sidebar = ({ currentPage, onNavigate }) => {
  return (
    <div className="w-60 bg-zinc-950 border-r border-zinc-800 h-screen flex flex-col p-6">
      <div className="mb-10">
        <div className="text-blue-500 text-xs font-medium tracking-widest uppercase mb-1">
          4-Month Program
        </div>
        <div className="text-white text-lg font-medium leading-tight">
          Internship<br />Schedule
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
              currentPage === id
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <Icon size={18} strokeWidth={1.75} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-zinc-800">
        <div className="text-xs text-zinc-500">May 6 – Sept 6, 2026</div>
        <div className="text-xs text-zinc-600 mt-1">122 days total</div>
      </div>
    </div>
  );
};
