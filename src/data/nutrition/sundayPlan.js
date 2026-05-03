/**
 * Sunday nutrition plan.
 * Sequenced for upper body lift mid-morning, then full rest day.
 */

export const sundayPlan = {
  label: 'Sunday (upper body morning)',
  meals: [
    {
      id: 'breakfast',
      name: 'Breakfast',
      time: '08:30',
      endTime: '09:15',
      calories: 700,
      description: 'Eggs, oats, fruit, coffee',
      macros: 'P: 40g | C: 75g | F: 25g',
    },
    {
      id: 'pre-workout',
      name: 'Pre-workout meal',
      time: '10:00',
      endTime: '10:30',
      calories: 350,
      description: 'Rice cakes with peanut butter and banana, 90 min before lifting',
      macros: 'P: 12g | C: 60g | F: 12g',
    },
    {
      id: 'post-workout',
      name: 'Post-workout meal',
      time: '13:00',
      endTime: '13:45',
      calories: 900,
      description: 'Big protein + carb meal. Chicken/beef, rice, vegetables',
      macros: 'P: 60g | C: 100g | F: 25g',
    },
    {
      id: 'snack',
      name: 'Afternoon snack',
      time: '17:00',
      endTime: '17:30',
      calories: 350,
      description: 'Cottage cheese, fruit, nuts.',
      macros: 'P: 25g | C: 30g | F: 12g',
    },
    {
      id: 'dinner',
      name: 'Dinner',
      time: '20:00',
      endTime: '20:45',
      calories: 800,
      description: 'Salmon, potatoes, salad',
      macros: 'P: 50g | C: 75g | F: 28g',
    },
  ],
};
