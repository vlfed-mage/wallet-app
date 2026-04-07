import type { Transaction } from '../types';

import { useNavigate } from 'react-router-dom';

import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { buildTransactionDetailPath } from '@/router';

import { formatTransactionAmount, formatTransactionDate } from '../utils';
import { TransactionIcon } from './transaction-icon';

interface TransactionItemProps {
  transaction: Transaction;
}

export const TransactionItem = ({ transaction }: TransactionItemProps) => {
  const navigate = useNavigate();
  const {
    id,
    name,
    description,
    type,
    amount,
    authorizedUser,
    iconColor,
    icon,
    date,
    cashbackPercent,
  } = transaction;
  const formattedAmount: string = formatTransactionAmount(type, amount);
  const formattedDate: string = formatTransactionDate(date);

  const handleClick = (): void => {
    navigate(buildTransactionDetailPath(id));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex w-full items-center gap-3 border-b border-gray-200 py-3 text-left last:border-b-0"
    >
      <TransactionIcon color={iconColor} icon={icon} />

      <div className="flex flex-1 items-start justify-between overflow-hidden">
        <div className="flex-1 overflow-hidden pr-2">
          <p className="truncate text-[15px] font-bold text-gray-900">{name}</p>
          <p className="truncate text-[13px] text-gray-500">{description}</p>
          <p className="truncate text-[12px] text-gray-400">
            {authorizedUser ? `${authorizedUser} \u2013 ` : ''}
            {formattedDate}
          </p>
        </div>

        <div className="flex shrink-0 items-start gap-2">
          <div className="flex flex-col items-end">
            <span className="text-[15px] font-medium text-gray-900">
              {formattedAmount}
            </span>
            {cashbackPercent ? (
              <span className="mt-1 rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-400">
                {cashbackPercent}%
              </span>
            ) : null}
          </div>
          <FontAwesomeIcon
            icon={faChevronRight}
            className="mt-1.5 text-xs text-gray-300"
          />
        </div>
      </div>
    </button>
  );
};
