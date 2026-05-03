import { useState, useMemo } from "react";
import { Sidebar } from "./components/layout/Sidebar.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { NutritionPage } from "./pages/NutritionPage.jsx";
import { WorkoutsPage } from "./pages/WorkoutsPage.jsx";
import { MuayThaiPage } from "./pages/MuayThaiPage.jsx";
import { useCurrentTime } from "./hooks/useCurrentTime.js";
import { buildDailySchedule } from "./data/schedule/index.js";
import { NUTRITION_PLAN } from "./data/nutrition/index.js";
import { getDayPlanType } from "./data/constants.js";

/**
 * Root component.
 * Holds the current page state and a live `now` clock used by every page.
 * Today's schedule and meal list are computed once per render via useMemo.
 */
function App() {
	const [currentPage, setCurrentPage] = useState("home");
	const now = useCurrentTime();
	const todayIndex = now.getDay();

	const schedule = useMemo(() => buildDailySchedule(todayIndex), [todayIndex]);
	const mealsForToday = NUTRITION_PLAN[getDayPlanType(todayIndex)].meals;

	return (
		<div className="flex h-screen bg-transparent">
			<Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
			<main className="flex-1 overflow-y-auto p-10">
				{currentPage === "home" && (
					<HomePage
						now={now}
						schedule={schedule}
						mealsForToday={mealsForToday}
					/>
				)}
				{currentPage === "nutrition" && <NutritionPage now={now} />}
				{currentPage === "workouts" && <WorkoutsPage now={now} />}
				{currentPage === "muaythai" && <MuayThaiPage now={now} />}
			</main>
		</div>
	);
}

export default App;
