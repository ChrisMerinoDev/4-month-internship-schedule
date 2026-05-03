/**
 * Wednesday nutrition plan — late-night gym session.
 * Replaces dinner with a pre-lift snack and post-lift recovery meal.
 */

export const trainingDayPlan = {
  label: 'Wednesday (training night)',
  meals: [
    {
      id: 'breakfast',
      name: 'Breakfast',
      time: '06:45',
      endTime: '07:30',
      calories: 750,
      description: 'Oats with milk, banana, peanut butter, whey scoop, 2 eggs',
      macros: 'P: 45g | C: 85g | F: 28g',
    },
    {
      id: 'lunch',
      name: 'Lunch (biggest meal)',
      time: '14:00',
      endTime: '15:00',
      calories: 950,
      description: 'Rice, chicken or beef, vegetables',
      macros: 'P: 55g | C: 110g | F: 28g',
    },
    {
      id: 'coaching-snack',
      name: 'Coaching snack',
      time: '17:30',
      endTime: '18:00',
      calories: 400,
      description: 'Trail mix or rice cake with peanut butter',
      macros: 'P: 15g | C: 45g | F: 18g',
    },
    {
      id: 'pre-lift',
      name: 'Pre-lift snack',
      time: '21:00',
      endTime: '21:15',
      calories: 250,
      description: 'Banana + whey shake. Train 9:15–10:00pm',
      macros: 'P: 25g | C: 30g | F: 3g',
    },
    {
      id: 'post-lift',
      name: 'Post-lift recovery meal',
      time: '22:15',
      endTime: '22:45',
      calories: 600,
      description:
        'Greek yogurt with granola and berries OR prepped chicken-and-rice bowl',
      macros: 'P: 40g | C: 70g | F: 12g',
    },
  ],
};
