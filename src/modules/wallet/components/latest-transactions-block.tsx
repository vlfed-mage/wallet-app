import type { Transaction } from '../types';

import { TransactionItem } from './transaction-item';

interface LatestTransactionsBlockProps {
  transactions: Transaction[];
}

export const LatestTransactionsBlock = ({
  transactions,
}: LatestTransactionsBlockProps) => {
  return (
    <div>
      <h2 className="mb-3 text-xl font-bold text-gray-900">
        Latest Transactions
      </h2>
      <div className="rounded-xl bg-white px-4 pb-2 pt-2 shadow-sm">
        {transactions.map((transaction: Transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </div>
  );
};
