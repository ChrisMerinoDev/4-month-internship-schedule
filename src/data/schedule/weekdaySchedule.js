/**
 * Builds the timeline for a standard weekday (Mon, Tue, Thu, Fri).
 * Internship 8am–2pm, lunch, gymnastics coaching 3:30–8:30pm, dinner, sleep.
 */

export const buildWeekdaySchedule = (workout) => {
  const blocks = [
    { time: '06:30', endTime: '06:45', type: 'wake', title: 'Wake up', icon: 'sun' },
  ];

  if (workout && workout.type !== 'gym') {
    blocks.push({
      time: workout.time,
      endTime: workout.endTime,
      type: 'workout',
      title: workout.title,
      icon: workout.type === 'home' ? 'flame' : 'heart',
    });
  }

  blocks.push(
    { time: '06:45', endTime: '07:30', type: 'meal', title: 'Breakfast', icon: 'utensils', mealId: 'breakfast' },
    { time: '07:30', endTime: '08:00', type: 'commute', title: 'Get ready & commute to internship', icon: 'briefcase' },
    { time: '08:00', endTime: '14:00', type: 'work', title: 'Frontend internship', icon: 'code' },
    { time: '11:30', endTime: '12:00', type: 'meal', title: 'Optional snack at desk', icon: 'utensils', mealId: 'snack-am' },
    { time: '14:00', endTime: '15:00', type: 'meal', title: 'Lunch & decompress', icon: 'utensils', mealId: 'lunch' },
    { time: '15:00', endTime: '15:30', type: 'commute', title: 'Commute to gymnastics gym', icon: 'briefcase' },
    { time: '15:30', endTime: '20:30', type: 'work', title: 'Gymnastics coaching', icon: 'briefcase' },
    { time: '17:30', endTime: '18:00', type: 'meal', title: 'Coaching snack', icon: 'utensils', mealId: 'coaching-snack' },
    { time: '20:30', endTime: '21:00', type: 'commute', title: 'Commute home', icon: 'briefcase' },
    { time: '21:00', endTime: '21:30', type: 'meal', title: 'Dinner & shower', icon: 'utensils', mealId: 'dinner' },
    { time: '21:30', endTime: '22:30', type: 'free', title: 'Free time / wind down', icon: 'heart' },
    { time: '22:30', endTime: '23:59', type: 'sleep', title: 'Sleep', icon: 'moon' }
  );

  return blocks.sort((a, b) => a.time.localeCompare(b.time));
};
