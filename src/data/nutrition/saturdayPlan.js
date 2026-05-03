/**
 * Saturday nutrition plan.
 * Sequenced for: light breakfast → bag work → refuel → lift → post-lift meal.
 * Two training sessions in the morning, free afternoon.
 */

export const saturdayPlan = {
  label: 'Saturday (bag + lift morning)',
  meals: [
    {
      id: 'pre-bag',
      name: 'Light breakfast (pre-bag)',
      time: '08:00',
      endTime: '08:30',
      calories: 300,
      description:
        'Banana + whey shake + 1 slice toast with honey. Easy to digest, fuel for bag work without sitting heavy.',
      macros: 'P: 28g | C: 50g | F: 5g',
    },
    {
      id: 'between-sessions',
      name: 'Refuel meal (between sessions)',
      time: '10:00',
      endTime: '10:45',
      calories: 700,
      description:
        'Rice, chicken or beef, vegetables, olive oil. Critical meal — refuel before lifting at 11.',
      macros: 'P: 50g | C: 80g | F: 22g',
    },
    {
      id: 'post-lift',
      name: 'Post-lift meal',
      time: '12:45',
      endTime: '13:30',
      calories: 750,
      description:
        'Second protein + carb meal. Salmon or chicken, sweet potato, salad.',
      macros: 'P: 50g | C: 75g | F: 25g',
    },
    {
      id: 'snack',
      name: 'Afternoon snack',
      time: '17:00',
      endTime: '17:30',
      calories: 350,
      description: 'Cottage cheese, fruit, nuts. Or Greek yogurt with granola.',
      macros: 'P: 25g | C: 30g | F: 12g',
    },
    {
      id: 'dinner',
      name: 'Dinner',
      time: '20:00',
      endTime: '20:45',
      calories: 800,
      description:
        'Steak or salmon, potatoes, vegetables. Bigger dinner since training was earlier.',
      macros: 'P: 55g | C: 75g | F: 28g',
    },
  ],
};
