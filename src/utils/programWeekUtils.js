/**
 * Determines which week (1–16) of the Muay Thai program corresponds to a given date.
 */

import { PROGRAM_START_DATE } from "../data/constants.js";

export const getCurrentProgramWeek = (now) => {
	const diffMs = now - PROGRAM_START_DATE;
	const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
	const week = Math.floor(diffDays / 7) + 1;
	return Math.max(1, Math.min(16, week));
};
