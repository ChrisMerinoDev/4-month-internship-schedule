import React, { useState } from 'react';
import { BlockProgress } from '../components/muaythai/BlockProgress.jsx';
import { WeekSelector } from '../components/muaythai/WeekSelector.jsx';
import { WeekHeader } from '../components/muaythai/WeekHeader.jsx';
import { RoundCard } from '../components/muaythai/RoundCard.jsx';
import { SaturdayReminders } from '../components/muaythai/SaturdayReminders.jsx';
import { MUAY_THAI_PROGRAM } from '../data/muaythai/index.js';
import { getCurrentProgramWeek } from '../utils/programWeekUtils.js';

/**
 * Muay Thai page: 4-block progress, week selector, week header, and the 6 rounds.
 * Defaults to the current program week based on today's date.
 */
export const MuayThaiPage = ({ now }) => {
  const currentWeek = getCurrentProgramWeek(now);
  const [selectedWeek, setSelectedWeek] = useState(currentWeek);
  const week = MUAY_THAI_PROGRAM.find((w) => w.week === selectedWeek);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2 tracking-tight">
          <span className="brand-text">Muay Thai program</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base">
          16-week progressive bag training · 6 rounds × 3 min · Saturday 9–10am, before lifting
        </p>
      </div>

      <BlockProgress currentWeek={currentWeek} />
      <WeekSelector
        selectedWeek={selectedWeek}
        onSelect={setSelectedWeek}
        currentWeek={currentWeek}
      />

      <WeekHeader week={week} isCurrent={selectedWeek === currentWeek} />

      <div className="space-y-3">
        {week.rounds.map((round) => (
          <RoundCard key={round.num} round={round} />
        ))}
      </div>

      <SaturdayReminders />
    </div>
  );
};
