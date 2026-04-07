import { getDayOfSeason } from './season';

const FIRST_DAY_POINTS = 2;
const SECOND_DAY_POINTS = 3;
const PREVIOUS_DAY_MULTIPLIER = 0.6;
const POINTS_THRESHOLD = 1000;

export function calculatePointsForDay(dayNumber: number): number {
  if (dayNumber <= 0) {
    return 0;
  }

  if (dayNumber === 1) {
    return FIRST_DAY_POINTS;
  }

  if (dayNumber === 2) {
    return SECOND_DAY_POINTS;
  }

  let previousTwo: number = FIRST_DAY_POINTS;
  let previousOne: number = SECOND_DAY_POINTS;

  for (let day: number = 3; day <= dayNumber; day++) {
    const current: number = Math.round(
      previousTwo + PREVIOUS_DAY_MULTIPLIER * previousOne
    );
    previousTwo = previousOne;
    previousOne = current;
  }

  return previousOne;
}

export const formatPoints = (points: number): string => {
  if (points >= POINTS_THRESHOLD) {
    return `${Math.round(points / POINTS_THRESHOLD)}K`;
  }
  return `${points}`;
};

export const getDailyPoints = (date: Date = new Date()): string => {
  const dayOfSeason: number = getDayOfSeason(date);
  const points: number = calculatePointsForDay(dayOfSeason);
  return formatPoints(points);
};
