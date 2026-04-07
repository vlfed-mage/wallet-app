import type { RouteObject } from 'react-router-dom';

import { TransactionDetail, TransactionsList } from '../modules/wallet';
import { ROUTE_PATHS } from './paths';

export const ROUTES: RouteObject[] = [
  { path: ROUTE_PATHS.transactionsList, element: <TransactionsList /> },
  { path: ROUTE_PATHS.transactionDetail, element: <TransactionDetail /> },
];
