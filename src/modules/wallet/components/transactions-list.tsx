import { transactions } from '../data';
import { CardBalanceBlock } from './card-balance-block';
import { DailyPointsBlock } from './daily-points-block';
import { LatestTransactionsBlock } from './latest-transactions-block';
import { NoPaymentDueBlock } from './no-payment-due-block';
import { PageContainer } from './page-container';

export const TransactionsList = () => {
  return (
    <PageContainer>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-3">
            <CardBalanceBlock />
            <DailyPointsBlock />
          </div>
          <NoPaymentDueBlock />
        </div>
        <LatestTransactionsBlock transactions={transactions} />
      </div>
    </PageContainer>
  );
};
