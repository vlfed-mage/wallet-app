export const CARD_LIMIT = 1500;
const BALANCE_MIN = 0;
const BALANCE_PRECISION = 2;
const CENTS_MULTIPLIER = 100;

export const generateCardBalance = (): number => {
  const randomBalance: number =
    Math.floor(Math.random() * CARD_LIMIT * CENTS_MULTIPLIER) /
    CENTS_MULTIPLIER;
  return Number(randomBalance.toFixed(BALANCE_PRECISION));
};

export const calculateAvailableBalance = (balance: number): number => {
  const available: number = CARD_LIMIT - balance;
  return Math.max(BALANCE_MIN, Number(available.toFixed(BALANCE_PRECISION)));
};
