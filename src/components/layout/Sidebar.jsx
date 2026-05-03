import React, { useEffect } from 'react';
import { Home, Utensils, Dumbbell, Flame, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home',     label: 'Home',      Icon: Home },
  { id: 'nutrition', label: 'Nutrition', Icon: Utensils },
  { id: 'workouts', label: 'Workouts',  Icon: Dumbbell },
  { id: 'muaythai', label: 'Muay Thai', Icon: Flame },
];

export const Sidebar = ({ currentPage, onNavigate, isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleNavigate = (id) => {
    onNavigate(id);
    onClose?.();
  };

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        className={`md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        className={`fixed md:static z-50 top-0 left-0 h-screen w-64 md:w-60 flex flex-col p-6 border-r border-white/5 bg-ink-950/90 md:bg-ink-950/60 backdrop-blur-xl transform transition-transform md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* subtle vertical brand line on the right edge */}
        <div className="absolute top-0 right-0 h-full w-px bg-gradient-to-b from-transparent via-brand-500/30 to-transparent" />

        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="md:hidden absolute top-4 right-4 text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-white/5"
          aria-label="Close menu"
        >
          <X size={18} strokeWidth={1.75} />
        </button>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-brand-gradient shadow-glow-brand flex items-center justify-center">
              <Flame size={14} strokeWidth={2.25} className="text-white" />
            </div>
            <div className="text-[10px] font-semibold tracking-[0.18em] uppercase brand-text">
              4-Month Program
            </div>
          </div>
          <div className="text-white text-lg font-semibold leading-tight tracking-tight">
            Internship<br />Schedule
          </div>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = currentPage === id;
            return (
              <button
                key={id}
                onClick={() => handleNavigate(id)}
                className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                  active
                    ? 'text-white bg-gradient-to-r from-brand-500/15 to-fuchsia-500/5 border border-brand-500/25'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-gradient-to-b from-brand-400 to-fuchsia-400" />
                )}
                <Icon
                  size={18}
                  strokeWidth={1.75}
                  className={active ? 'text-brand-300' : 'group-hover:text-brand-300 transition-colors'}
                />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5">
          <div className="text-xs text-zinc-400 font-medium">May 6 – Sept 6, 2026</div>
          <div className="text-[11px] text-zinc-600 mt-1 font-mono">122 days total</div>
        </div>
      </aside>
    </>
  );
};
