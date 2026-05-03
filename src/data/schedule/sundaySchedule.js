/**
 * Sunday timeline.
 * Sleep in slightly, breakfast, upper body lift, post-workout meal, rest.
 */

export const buildSundaySchedule = (workout) => {
  return [
    { time: '08:00', endTime: '08:30', type: 'wake', title: 'Wake up & morning routine', icon: 'sun' },
    { time: '08:30', endTime: '09:15', type: 'meal', title: 'Breakfast', icon: 'utensils', mealId: 'breakfast' },
    { time: '09:15', endTime: '10:00', type: 'free', title: 'Free time / mobility', icon: 'coffee' },
    { time: '10:00', endTime: '10:30', type: 'meal', title: 'Pre-workout meal', icon: 'utensils', mealId: 'pre-workout' },
    { time: '10:30', endTime: '12:00', type: 'workout', title: workout.title, icon: 'dumbbell' },
    { time: '12:00', endTime: '13:00', type: 'rest', title: 'Shower & rest', icon: 'shower' },
    { time: '13:00', endTime: '13:45', type: 'meal', title: 'Post-workout meal', icon: 'utensils', mealId: 'post-workout' },
    { time: '13:45', endTime: '17:00', type: 'free', title: 'Free time / errands / study', icon: 'book' },
    { time: '17:00', endTime: '17:30', type: 'meal', title: 'Afternoon snack', icon: 'utensils', mealId: 'snack' },
    { time: '17:30', endTime: '20:00', type: 'free', title: 'Personal time', icon: 'heart' },
    { time: '20:00', endTime: '20:45', type: 'meal', title: 'Dinner', icon: 'utensils', mealId: 'dinner' },
    { time: '20:45', endTime: '22:30', type: 'free', title: 'Wind down', icon: 'moon' },
    { time: '22:30', endTime: '23:59', type: 'sleep', title: 'Sleep', icon: 'moon' },
  ];
};
