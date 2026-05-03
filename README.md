# 4-Month Internship Schedule Program

A personal scheduling app for Chris's frontend internship + gymnastics coaching + lifting + Muay Thai routine, May 6 – September 6, 2026.

## Quick start

```bash
npm install
npm run dev
```

App runs at `http://localhost:3000`.

## Build for production

```bash
npm run build
npm run preview
```

## Folder structure

```
internship-app/
├── index.html              # Vite entry HTML
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx            # React root mount
    ├── App.jsx             # Root component + page router
    ├── styles/
    │   └── index.css       # Tailwind + custom animations
    │
    ├── data/               # Pure data — no React, no logic
    │   ├── constants.js    # DAYS_OF_WEEK, program dates, helpers
    │   ├── workoutPlan.js  # Weekly workout schedule
    │   ├── nutrition/
    │   │   ├── weekdayPlan.js
    │   │   ├── trainingDayPlan.js
    │   │   ├── saturdayPlan.js
    │   │   ├── sundayPlan.js
    │   │   └── index.js    # Barrel export
    │   ├── schedule/
    │   │   ├── weekdaySchedule.js
    │   │   ├── wednesdaySchedule.js
    │   │   ├── saturdaySchedule.js
    │   │   ├── sundaySchedule.js
    │   │   └── index.js    # Picks right builder by day index
    │   └── muaythai/
    │       ├── block1Foundations.js   # Weeks 1–4
    │       ├── block2Combinations.js  # Weeks 5–8
    │       ├── block3Power.js         # Weeks 9–12
    │       ├── block4FightIQ.js       # Weeks 13–16
    │       └── index.js               # Combined 16-week program
    │
    ├── hooks/
    │   └── useCurrentTime.js   # Live clock that re-renders every 30s
    │
    ├── utils/                  # Pure functions, no React
    │   ├── timeUtils.js        # Time parsing, formatting, comparisons
    │   ├── scheduleUtils.js    # Find current/next activity in schedule
    │   ├── programWeekUtils.js # Calculate program week from date
    │   └── typeStyles.js       # Activity type → CSS class mapping
    │
    ├── components/
    │   ├── layout/
    │   │   └── Sidebar.jsx
    │   ├── shared/
    │   │   └── ActivityIcon.jsx        # Lucide icon resolver
    │   ├── home/
    │   │   ├── Greeting.jsx
    │   │   ├── CurrentActivityCard.jsx
    │   │   ├── UpNextCard.jsx
    │   │   ├── LocalTimeCard.jsx
    │   │   └── TodayTimeline.jsx
    │   ├── nutrition/
    │   │   ├── DayTabs.jsx
    │   │   ├── DaySummaryHeader.jsx
    │   │   └── MealCard.jsx
    │   ├── workouts/
    │   │   ├── WorkoutsStatsBar.jsx
    │   │   └── WorkoutDayCard.jsx
    │   └── muaythai/
    │       ├── BlockProgress.jsx
    │       ├── WeekSelector.jsx
    │       ├── WeekHeader.jsx
    │       ├── RoundCard.jsx
    │       └── SaturdayReminders.jsx
    │
    └── pages/
        ├── HomePage.jsx
        ├── NutritionPage.jsx
        ├── WorkoutsPage.jsx
        └── MuayThaiPage.jsx
```

## Architecture notes

**Separation of concerns:**
- `data/` — Pure data exports. No React, no functions that touch the DOM.
- `utils/` — Pure functions. Easy to unit test.
- `hooks/` — Custom React hooks. Reusable logic with state.
- `components/` — Presentational components. Receive props, render UI.
- `pages/` — Page-level components. Compose smaller components into views.

**Data flow:**
1. `App.jsx` owns the `currentPage` state and the live `now` clock.
2. Each page receives `now` and pulls its own data from the `data/` modules.
3. Components are mostly stateless — they receive props and render.

**Adding a new feature:**
- New page → add to `pages/`, register in `App.jsx`, add nav item to `Sidebar.jsx`.
- New meal/workout → edit the relevant file in `data/`. UI updates automatically.
- New utility → add to `utils/` as a pure function with JSDoc.

## Tech stack

- **React 18** — UI
- **Vite** — dev server + build tool
- **Tailwind CSS** — styling
- **lucide-react** — icons

Total: ~30 source files, every file under 150 lines.
