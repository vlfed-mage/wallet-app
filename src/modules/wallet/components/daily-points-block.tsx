import { useMemo } from 'react';

import { getDailyPoints } from '../utils';

export const DailyPointsBlock = () => {
  const points: string = useMemo(() => getDailyPoints(), []);

  return (
    <div className="flex flex-col rounded-xl bg-white p-4 shadow-sm">
      <span className="text-sm font-semibold text-gray-900">Daily Points</span>
      <span className="text-lg font-medium text-gray-400">{points}</span>
    </div>
  );
};
