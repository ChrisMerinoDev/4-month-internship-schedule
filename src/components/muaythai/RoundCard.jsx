import React from 'react';

const INTENSITY_COLORS = {
  'Low':                       'bg-zinc-800 text-zinc-400',
  'Low-medium':                'bg-blue-500/10 text-blue-400',
  'Medium':                    'bg-blue-500/20 text-blue-300',
  'Medium-high':               'bg-amber-500/20 text-amber-300',
  'High':                      'bg-orange-500/20 text-orange-300',
  'High effort, low pace':     'bg-orange-500/20 text-orange-300',
  'High effort, medium pace':  'bg-orange-500/20 text-orange-300',
  'Medium pace, sharp':        'bg-amber-500/20 text-amber-300',
  'High pace, controlled':     'bg-orange-500/20 text-orange-300',
  'High pace':                 'bg-orange-500/20 text-orange-300',
  'Mixed':                     'bg-purple-500/20 text-purple-300',
  'Very high':                 'bg-red-500/20 text-red-300',
};

export const RoundCard = ({ round }) => {
  const intensityClass = INTENSITY_COLORS[round.intensity] || 'bg-zinc-800 text-zinc-400';

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-medium">
            R{round.num}
          </div>
          <div>
            <h4 className="text-white font-medium">{round.focus}</h4>
            <div className="text-zinc-500 text-xs mt-0.5">3 minutes · 60 sec rest after</div>
          </div>
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${intensityClass}`}>
          {round.intensity}
        </span>
      </div>
      <p className="text-zinc-300 text-sm leading-relaxed">{round.work}</p>
    </div>
  );
};
