import React from 'react';

const INTENSITY_COLORS = {
  'Low':                       'bg-white/5 text-zinc-400 border border-white/10',
  'Low-medium':                'bg-sky-500/10 text-sky-300 border border-sky-500/30',
  'Medium':                    'bg-sky-500/15 text-sky-200 border border-sky-500/30',
  'Medium-high':               'bg-amber-500/15 text-amber-200 border border-amber-500/30',
  'High':                      'bg-rose-500/15 text-rose-200 border border-rose-500/30',
  'High effort, low pace':     'bg-rose-500/15 text-rose-200 border border-rose-500/30',
  'High effort, medium pace':  'bg-rose-500/15 text-rose-200 border border-rose-500/30',
  'Medium pace, sharp':        'bg-amber-500/15 text-amber-200 border border-amber-500/30',
  'High pace, controlled':     'bg-rose-500/15 text-rose-200 border border-rose-500/30',
  'High pace':                 'bg-rose-500/15 text-rose-200 border border-rose-500/30',
  'Mixed':                     'bg-violet-500/15 text-violet-200 border border-violet-500/30',
  'Very high':                 'bg-red-500/20 text-red-200 border border-red-500/40',
};

export const RoundCard = ({ round }) => {
  const intensityClass = INTENSITY_COLORS[round.intensity] || 'bg-white/5 text-zinc-400 border border-white/10';

  return (
    <div className="glass-card glass-card-hover rounded-xl p-5 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-rose-500/20 to-fuchsia-500/10 border border-rose-500/30 flex items-center justify-center text-rose-200 font-semibold tracking-tight">
            R{round.num}
          </div>
          <div>
            <h4 className="text-white font-semibold tracking-tight">{round.focus}</h4>
            <div className="text-zinc-500 text-xs mt-0.5 font-mono">3 min · 60s rest after</div>
          </div>
        </div>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full ${intensityClass}`}>
          {round.intensity}
        </span>
      </div>
      <p className="text-zinc-300 text-sm leading-relaxed">{round.work}</p>
    </div>
  );
};
