import type { Transaction } from '../types';

import { useParams } from 'react-router-dom';

import { PAYMENT_TYPE } from '../constants';
import { transactions } from '../data';
import { formatTransactionAmount, formatTransactionDate } from '../utils';
import { BackButton } from './back-button';
import { DetailRow } from './detail-row';
import { PageContainer } from './page-container';
import { TransactionIcon } from './transaction-icon';

export const TransactionDetail = () => {
  const { transactionId } = useParams<{ transactionId: string }>();

  const transaction: Transaction | undefined = transactions.find(
    (item: Transaction) => item.id === transactionId
  );

  if (!transaction) {
    return (
      <PageContainer>
        <BackButton />
        <p className="text-[13px] text-gray-500">Transaction not found.</p>
      </PageContainer>
    );
  }

  const {
    name,
    description,
    type,
    amount,
    isPending,
    authorizedUser,
    iconColor,
    icon,
    date,
  } = transaction;
  const formattedAmount: string = formatTransactionAmount(type, amount);
  const formattedDate: string = formatTransactionDate(date);
  const isPayment: boolean = type === PAYMENT_TYPE;
  const statusLabel: string = isPending ? 'Pending' : 'Completed';
  const statusColor: string = isPending ? 'text-orange-500' : 'text-green-600';
  const amountColor: string = isPayment ? 'text-green-600' : 'text-gray-900';

  return (
    <PageContainer>
      <BackButton />

      <div className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <TransactionIcon color={iconColor} icon={icon} size="large" />
          <div className="overflow-hidden">
            <p className="text-base font-bold text-gray-900">{name}</p>
            <p className="truncate text-[12px] text-gray-400">{description}</p>
          </div>
        </div>

        <div className="divide-y divide-gray-50 border-t border-gray-100">
          <DetailRow
            label="Amount"
            value={formattedAmount}
            valueClassName={amountColor}
          />
          <DetailRow label="Type" value={type} />
          <DetailRow label="Date" value={formattedDate} />
          <DetailRow
            label="Status"
            value={statusLabel}
            valueClassName={statusColor}
          />
          {authorizedUser ? (
            <DetailRow label="Authorized User" value={authorizedUser} />
          ) : null}
          <DetailRow label="Description" value={description} />
        </div>
      </div>
    </PageContainer>
  );
};
