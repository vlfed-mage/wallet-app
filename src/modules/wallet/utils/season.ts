import { MILLISECONDS_PER_DAY } from '../constants';

interface SeasonInfo {
  startMonth: number;
  startDay: number;
}

const SEASONS: SeasonInfo[] = [
  { startMonth: 2, startDay: 1 },
  { startMonth: 5, startDay: 1 },
  { startMonth: 8, startDay: 1 },
  { startMonth: 11, startDay: 1 },
];

export function getSeasonStartDate(date: Date): Date {
  const year: number = date.getFullYear();

  const currentSeasonIndex: number = SEASONS.reduce(
    (latestIndex: number, season: SeasonInfo, index: number) => {
      const seasonDate: Date = new Date(
        year,
        season.startMonth,
        season.startDay
      );
      return seasonDate <= date ? index : latestIndex;
    },
    -1
  );

  if (currentSeasonIndex === -1) {
    const previousYear: number = year - 1;
    const lastSeason: SeasonInfo = SEASONS[SEASONS.length - 1];
    return new Date(previousYear, lastSeason.startMonth, lastSeason.startDay);
  }

  const season: SeasonInfo = SEASONS[currentSeasonIndex];
  return new Date(year, season.startMonth, season.startDay);
}

export const getDayOfSeason = (date: Date): number => {
  const seasonStart: Date = getSeasonStartDate(date);
  const differenceInMilliseconds: number =
    date.getTime() - seasonStart.getTime();
  const differenceInDays: number = Math.floor(
    differenceInMilliseconds / MILLISECONDS_PER_DAY
  );
  return differenceInDays + 1;
};
