import React, { useState } from 'react';
import { DayTabs } from '../components/nutrition/DayTabs.jsx';
import { DaySummaryHeader } from '../components/nutrition/DaySummaryHeader.jsx';
import { MealCard } from '../components/nutrition/MealCard.jsx';
import { NUTRITION_PLAN } from '../data/nutrition/index.js';
import { getDayPlanType } from '../data/constants.js';
import { isCurrentBlock } from '../utils/timeUtils.js';

/**
 * Nutrition page: day tabs at top, summary header, then meal cards for the selected day.
 */
export const NutritionPage = ({ now }) => {
  const todayIndex = now.getDay();
  const [selectedDay, setSelectedDay] = useState(todayIndex);

  const planType = getDayPlanType(selectedDay);
  const plan = NUTRITION_PLAN[planType];
  const totalCals = plan.meals.reduce((sum, m) => sum + m.calories, 0);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-2 tracking-tight">
          <span className="brand-text">Nutrition</span>
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base">
          Slow lean bulk · ~3,200–3,500 cal/day · 0.9–1g protein per lb bodyweight
        </p>
      </div>

      <DayTabs
        selectedDay={selectedDay}
        onSelect={setSelectedDay}
        todayIndex={todayIndex}
      />

      <DaySummaryHeader
        selectedDay={selectedDay}
        plan={plan}
        totalCals={totalCals}
      />

      <div className="space-y-3">
        {plan.meals.map((meal) => (
          <MealCard
            key={meal.id}
            meal={meal}
            isCurrent={selectedDay === todayIndex && isCurrentBlock(meal, now)}
          />
        ))}
      </div>
    </div>
  );
};
