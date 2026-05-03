/**
 * Wednesday timeline.
 * Same as weekday up to 9pm, then pre-lift snack, gym, post-lift recovery meal.
 */

export const buildWednesdaySchedule = (workout) => {
  return [
    { time: '06:30', endTime: '06:45', type: 'wake', title: 'Wake up', icon: 'sun' },
    { time: '06:45', endTime: '07:30', type: 'meal', title: 'Breakfast', icon: 'utensils', mealId: 'breakfast' },
    { time: '07:30', endTime: '08:00', type: 'commute', title: 'Get ready & commute to internship', icon: 'briefcase' },
    { time: '08:00', endTime: '14:00', type: 'work', title: 'Frontend internship', icon: 'code' },
    { time: '14:00', endTime: '15:00', type: 'meal', title: 'Lunch & decompress', icon: 'utensils', mealId: 'lunch' },
    { time: '15:00', endTime: '15:30', type: 'commute', title: 'Commute to gymnastics gym', icon: 'briefcase' },
    { time: '15:30', endTime: '20:30', type: 'work', title: 'Gymnastics coaching', icon: 'briefcase' },
    { time: '17:30', endTime: '18:00', type: 'meal', title: 'Coaching snack', icon: 'utensils', mealId: 'coaching-snack' },
    { time: '20:30', endTime: '21:00', type: 'commute', title: 'Commute home / change', icon: 'briefcase' },
    { time: '21:00', endTime: '21:15', type: 'meal', title: 'Pre-lift snack', icon: 'utensils', mealId: 'pre-lift' },
    { time: '21:15', endTime: '22:00', type: 'workout', title: workout.title, icon: 'dumbbell' },
    { time: '22:00', endTime: '22:15', type: 'commute', title: 'Shower', icon: 'shower' },
    { time: '22:15', endTime: '22:45', type: 'meal', title: 'Post-lift recovery meal', icon: 'utensils', mealId: 'post-lift' },
    { time: '22:45', endTime: '23:30', type: 'sleep', title: 'Wind down & sleep', icon: 'moon' },
  ];
};
