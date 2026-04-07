import { useMemo } from 'react';

import { calculateAvailableBalance, generateCardBalance } from '../utils';

export const CardBalanceBlock = () => {
  const { balance, available } = useMemo(() => {
    const generatedBalance: number = generateCardBalance();
    return {
      balance: generatedBalance,
      available: calculateAvailableBalance(generatedBalance),
    };
  }, []);

  return (
    <div className="flex flex-col gap-1 rounded-xl bg-white p-4 shadow-sm">
      <span className="text-sm font-semibold text-gray-900">Card Balance</span>
      <span className="text-3xl font-bold leading-tight text-gray-900">
        ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </span>
      <span className="text-sm text-gray-500">
        ${available.toLocaleString('en-US', { minimumFractionDigits: 2 })}{' '}
        Available
      </span>
    </div>
  );
};
