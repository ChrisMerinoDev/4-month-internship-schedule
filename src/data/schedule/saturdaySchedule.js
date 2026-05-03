/**
 * Saturday timeline.
 * 8am light breakfast → 9am bag work → 10am refuel → 11am lift → afternoon free.
 */

export const buildSaturdaySchedule = () => {
  return [
    { time: '08:00', endTime: '08:30', type: 'meal', title: 'Light breakfast (pre-bag)', icon: 'utensils', mealId: 'pre-bag' },
    { time: '08:30', endTime: '09:00', type: 'commute', title: 'Get to gym', icon: 'briefcase' },
    { time: '09:00', endTime: '10:00', type: 'workout', title: 'Muay Thai bag work', icon: 'flame' },
    { time: '10:00', endTime: '10:45', type: 'meal', title: 'Refuel meal between sessions', icon: 'utensils', mealId: 'between-sessions' },
    { time: '10:45', endTime: '11:00', type: 'rest', title: 'Rest & prep for lift', icon: 'coffee' },
    { time: '11:00', endTime: '12:30', type: 'workout', title: 'Lower body lift', icon: 'dumbbell' },
    { time: '12:30', endTime: '12:45', type: 'commute', title: 'Shower at gym or head home', icon: 'shower' },
    { time: '12:45', endTime: '13:30', type: 'meal', title: 'Post-lift meal', icon: 'utensils', mealId: 'post-lift' },
    { time: '13:30', endTime: '17:00', type: 'free', title: 'Free afternoon', icon: 'heart' },
    { time: '17:00', endTime: '17:30', type: 'meal', title: 'Afternoon snack', icon: 'utensils', mealId: 'snack' },
    { time: '17:30', endTime: '20:00', type: 'free', title: 'Personal time', icon: 'heart' },
    { time: '20:00', endTime: '20:45', type: 'meal', title: 'Dinner', icon: 'utensils', mealId: 'dinner' },
    { time: '20:45', endTime: '22:30', type: 'free', title: 'Wind down', icon: 'moon' },
    { time: '22:30', endTime: '23:59', type: 'sleep', title: 'Sleep', icon: 'moon' },
  ];
};
