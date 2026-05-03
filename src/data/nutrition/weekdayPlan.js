/**
 * Standard weekday nutrition plan.
 * Used for Mon, Tue, Thu, Fri (non-training, non-weekend days).
 * Calorie target: ~3,300 cal — slow lean bulk.
 */

export const weekdayPlan = {
  label: 'Weekday (Mon, Tue, Thu, Fri)',
  meals: [
    {
      id: 'breakfast',
      name: 'Breakfast',
      time: '06:45',
      endTime: '07:30',
      calories: 750,
      description:
        'Oats with milk, banana, peanut butter, whey scoop, 2 eggs on the side',
      macros: 'P: 45g | C: 85g | F: 28g',
    },
    {
      id: 'snack-am',
      name: 'Mid-morning snack (optional)',
      time: '11:30',
      endTime: '12:00',
      calories: 200,
      description: 'Greek yogurt or protein bar at desk if hungry',
      macros: 'P: 20g | C: 20g | F: 5g',
    },
    {
      id: 'lunch',
      name: 'Lunch (biggest meal)',
      time: '14:00',
      endTime: '15:00',
      calories: 950,
      description:
        'Rice, chicken or beef, vegetables, olive oil. Eat enough to fuel coaching but not stuffed.',
      macros: 'P: 55g | C: 110g | F: 28g',
    },
    {
      id: 'coaching-snack',
      name: 'Coaching snack',
      time: '17:30',
      endTime: '18:00',
      calories: 400,
      description:
        'Trail mix, jerky, fruit, or rice cake with peanut butter between rotations',
      macros: 'P: 15g | C: 45g | F: 18g',
    },
    {
      id: 'dinner',
      name: 'Dinner',
      time: '21:00',
      endTime: '21:30',
      calories: 750,
      description: 'Salmon or chicken, potatoes or rice, salad with olive oil',
      macros: 'P: 50g | C: 70g | F: 25g',
    },
  ],
};
