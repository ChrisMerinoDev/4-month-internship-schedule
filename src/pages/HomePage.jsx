import React from 'react';
import { Greeting } from '../components/home/Greeting.jsx';
import { CurrentActivityCard } from '../components/home/CurrentActivityCard.jsx';
import { UpNextCard } from '../components/home/UpNextCard.jsx';
import { LocalTimeCard } from '../components/home/LocalTimeCard.jsx';
import { TodayTimeline } from '../components/home/TodayTimeline.jsx';
import { findCurrentActivity, findNextActivity } from '../utils/scheduleUtils.js';

/**
 * Home page: greeting, current activity hero, up-next sidebar, full timeline.
 */
export const HomePage = ({ now, schedule, mealsForToday }) => {
  const currentActivity = findCurrentActivity(schedule, now);
  const nextActivity = findNextActivity(schedule, now);
  const currentMeal = currentActivity?.mealId
    ? mealsForToday.find((m) => m.id === currentActivity.mealId)
    : null;

  return (
    <div className="max-w-4xl">
      <Greeting now={now} />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="col-span-2">
          <CurrentActivityCard activity={currentActivity} mealDetails={currentMeal} />
        </div>
        <div className="space-y-4">
          <UpNextCard activity={nextActivity} />
          <LocalTimeCard now={now} />
        </div>
      </div>

      <TodayTimeline schedule={schedule} now={now} />
    </div>
  );
};
