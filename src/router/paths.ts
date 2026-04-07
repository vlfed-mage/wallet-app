export const ROUTE_PATHS = {
  transactionsList: '/',
  transactionDetail: '/transaction/:transactionId',
};

export const buildTransactionDetailPath = (transactionId: string): string =>
  `/transaction/${transactionId}`;
