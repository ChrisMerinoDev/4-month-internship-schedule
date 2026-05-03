import React, { useState, useMemo } from 'react';
import { Greeting } from '../components/home/Greeting.jsx';
import { CurrentActivityCard } from '../components/home/CurrentActivityCard.jsx';
import { UpNextCard } from '../components/home/UpNextCard.jsx';
import { LocalTimeCard } from '../components/home/LocalTimeCard.jsx';
import { TodayTimeline } from '../components/home/TodayTimeline.jsx';
import { ScheduleDayPicker } from '../components/home/ScheduleDayPicker.jsx';
import { findCurrentActivity, findNextActivity } from '../utils/scheduleUtils.js';
import { buildDailySchedule } from '../data/schedule/index.js';

/**
 * Home page: greeting, current activity hero, up-next sidebar, and a
 * timeline that can be filtered by day.
 */
export const HomePage = ({ now, schedule, mealsForToday }) => {
  const todayIndex = now.getDay();
  const [selectedDay, setSelectedDay] = useState(todayIndex);

  const selectedSchedule = useMemo(
    () => (selectedDay === todayIndex ? schedule : buildDailySchedule(selectedDay)),
    [selectedDay, todayIndex, schedule]
  );

  const currentActivity = findCurrentActivity(schedule, now);
  const nextActivity = findNextActivity(schedule, now);
  const currentMeal = currentActivity?.mealId
    ? mealsForToday.find((m) => m.id === currentActivity.mealId)
    : null;

  return (
    <div className="max-w-4xl mx-auto">
      <Greeting now={now} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-2">
          <CurrentActivityCard activity={currentActivity} mealDetails={currentMeal} />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
          <UpNextCard activity={nextActivity} />
          <LocalTimeCard now={now} />
        </div>
      </div>

      <ScheduleDayPicker
        selectedDay={selectedDay}
        onSelect={setSelectedDay}
        todayIndex={todayIndex}
      />

      <TodayTimeline
        schedule={selectedSchedule}
        now={now}
        selectedDay={selectedDay}
        todayIndex={todayIndex}
      />
    </div>
  );
};
