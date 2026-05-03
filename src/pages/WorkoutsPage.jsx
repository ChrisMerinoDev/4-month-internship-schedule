import React from 'react';
import { WorkoutsStatsBar } from '../components/workouts/WorkoutsStatsBar.jsx';
import { WorkoutDayCard } from '../components/workouts/WorkoutDayCard.jsx';
import { WORKOUT_PLAN } from '../data/workoutPlan.js';
import { DAYS_OF_WEEK } from '../data/constants.js';

/**
 * Workouts page: header, stats, and a 2-column grid of all 7 days.
 * Days are displayed Monday-first since the work week starts there.
 */
export const WorkoutsPage = ({ now }) => {
  const todayIndex = now.getDay();
  const todayName = DAYS_OF_WEEK[todayIndex];

  // Reorder: Mon, Tue, Wed, Thu, Fri, Sat, Sun
  const orderedDays = [...DAYS_OF_WEEK.slice(1), DAYS_OF_WEEK[0]];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2 tracking-tight">
          <span className="brand-text">Workouts</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base">
          3 gym sessions · 4 home sessions · Recovery built in
        </p>
      </div>

      <WorkoutsStatsBar />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {orderedDays.map((day) => (
          <WorkoutDayCard
            key={day}
            day={day}
            workout={WORKOUT_PLAN[day]}
            isToday={day === todayName}
          />
        ))}
      </div>
    </div>
  );
};
