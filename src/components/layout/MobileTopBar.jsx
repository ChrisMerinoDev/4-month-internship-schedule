import React from 'react';
import { Menu, Flame } from 'lucide-react';

const PAGE_LABELS = {
  home: 'Home',
  nutrition: 'Nutrition',
  workouts: 'Workouts',
  muaythai: 'Muay Thai',
};

export const MobileTopBar = ({ currentPage, onOpenMenu }) => {
  return (
    <header className="md:hidden sticky top-0 z-30 flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-ink-950/80 backdrop-blur-xl">
      <button
        onClick={onOpenMenu}
        className="p-2 -ml-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/5"
        aria-label="Open menu"
      >
        <Menu size={20} strokeWidth={1.75} />
      </button>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-brand-gradient shadow-glow-brand flex items-center justify-center">
          <Flame size={12} strokeWidth={2.25} className="text-white" />
        </div>
        <span className="text-white text-sm font-semibold tracking-tight">
          {PAGE_LABELS[currentPage] || 'Schedule'}
        </span>
      </div>
    </header>
  );
};
