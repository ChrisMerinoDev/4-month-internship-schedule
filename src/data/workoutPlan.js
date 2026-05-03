/**
 * Weekly workout plan, keyed by day name.
 * - 'gym': dedicated gym session (Saturday, Sunday, Wednesday)
 * - 'home': bodyweight or skill work at home
 * - 'rest': active recovery only
 */

export const WORKOUT_PLAN = {
  Sunday: {
    type: 'gym',
    title: 'Upper body — heavy',
    time: '10:30',
    endTime: '12:00',
    location: 'Gym',
    description: 'Full recovery from Saturday. Push hard.',
    exercises: [
      { name: 'Bench press', sets: '4 x 5–6', notes: 'Top set heavy, back off 10%' },
      { name: 'Weighted pull-ups or barbell row', sets: '4 x 6–8', notes: '' },
      { name: 'Overhead press', sets: '3 x 6–8', notes: '' },
      { name: 'Incline dumbbell press', sets: '3 x 8–10', notes: '' },
      { name: 'Cable row or chest-supported row', sets: '3 x 10–12', notes: '' },
      { name: 'Lateral raises + curls superset', sets: '3 x 12–15', notes: 'Pump finisher' },
    ],
  },
  Monday: {
    type: 'rest',
    title: 'Active recovery — mobility flow',
    time: '07:15',
    endTime: '07:25',
    location: 'Home',
    description:
      'Hip openers, thoracic rotations, shoulder dislocates. Coaching demands mobility — protect it.',
    exercises: [],
  },
  Tuesday: {
    type: 'home',
    title: 'Bodyweight circuit',
    time: '07:10',
    endTime: '07:25',
    location: 'Home',
    description: 'Easy effort, blood flow, no fatigue. 3 rounds.',
    exercises: [
      { name: 'Push-ups', sets: '3 x 15', notes: '' },
      { name: 'Inverted rows (table) or pull-ups', sets: '3 x 8–10', notes: '' },
      { name: 'Bodyweight squats', sets: '3 x 20', notes: '' },
      { name: 'Plank', sets: '3 x 45 sec', notes: '' },
    ],
  },
  Wednesday: {
    type: 'gym',
    title: 'Full body — short & sharp',
    time: '21:15',
    endTime: '22:00',
    location: 'Gym (after work)',
    description:
      'Maintenance session. 70–80% of weekend intensity. In, work, out.',
    exercises: [
      { name: 'Goblet squat or leg press', sets: '3 x 8', notes: 'Skip back squat this late' },
      { name: 'Incline dumbbell press', sets: '3 x 8', notes: '' },
      { name: 'Cable row or pull-up', sets: '3 x 8', notes: '' },
    ],
  },
  Thursday: {
    type: 'home',
    title: 'Shadow boxing / Muay Thai skill',
    time: '07:05',
    endTime: '07:25',
    location: 'Home',
    description:
      'Footwork, combinations, no power. Keeps the skill sharp without recovery cost.',
    exercises: [
      { name: 'Shadow boxing', sets: '4 x 3 min rounds', notes: 'Focus on form, not speed' },
      { name: 'Bag work (if available)', sets: 'Optional', notes: 'Light power, keep crisp' },
    ],
  },
  Friday: {
    type: 'rest',
    title: 'Walk — active recovery',
    time: '07:00',
    endTime: '07:25',
    location: 'Outdoors',
    description: 'Wind down before the weekend. 20–30 min walk if you can.',
    exercises: [],
  },
  Saturday: {
    type: 'gym',
    title: 'Muay Thai bag → Lower body lift',
    time: '09:00',
    endTime: '12:30',
    location: 'Gym (bag first, then lift)',
    description:
      'Bag work first on a fresh nervous system. Refuel with a real meal. Lift second. Done by 12:30pm — afternoon free.',
    exercises: [
      { name: 'Muay Thai bag — see Muay Thai page', sets: '6 x 3 min', notes: '9:00–10:00am, fresh CNS' },
      { name: 'Refuel meal between sessions', sets: '~700 cal', notes: '10:00–10:45am: rice + protein + veg' },
      { name: 'Back squat or deadlift', sets: '4 x 4–6', notes: 'Alternate weeks. Starts 11:00am' },
      { name: 'Romanian deadlift', sets: '3 x 8', notes: '' },
      { name: 'Leg press', sets: '3 x 10', notes: '' },
      { name: 'Hamstring curl', sets: '3 x 12', notes: '' },
      { name: 'Calf raises', sets: '4 x 12', notes: '' },
    ],
  },
};
