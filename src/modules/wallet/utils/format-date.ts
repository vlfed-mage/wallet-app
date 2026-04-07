import { MILLISECONDS_PER_DAY } from '../constants';

const DAYS_THRESHOLD_YESTERDAY = 1;
const DAYS_THRESHOLD_WEEK = 7;

const DAY_NAMES: string[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function formatTransactionDate(dateString: string): string {
  const transactionDate: Date = new Date(dateString);
  const today: Date = new Date();

  const todayStart: Date = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const transactionStart: Date = new Date(
    transactionDate.getFullYear(),
    transactionDate.getMonth(),
    transactionDate.getDate()
  );

  const differenceInDays: number = Math.floor(
    (todayStart.getTime() - transactionStart.getTime()) / MILLISECONDS_PER_DAY
  );

  if (differenceInDays === 0) {
    return 'Today';
  }

  if (differenceInDays === DAYS_THRESHOLD_YESTERDAY) {
    return 'Yesterday';
  }

  if (differenceInDays <= DAYS_THRESHOLD_WEEK) {
    return DAY_NAMES[transactionDate.getDay()];
  }

  const month: number = transactionDate.getMonth() + 1;
  const day: number = transactionDate.getDate();
  const year: number = transactionDate.getFullYear() % 100;
  return `${month}/${day}/${year}`;
}
