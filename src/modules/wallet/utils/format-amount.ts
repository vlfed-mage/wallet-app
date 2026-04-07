import { PAYMENT_TYPE } from '../constants';

export const formatTransactionAmount = (
  type: string,
  amount: number
): string => {
  const prefix: string = type === PAYMENT_TYPE ? '+' : '';
  return `${prefix}$${amount.toFixed(2)}`;
};
