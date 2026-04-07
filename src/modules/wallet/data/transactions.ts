import type { Transaction } from '../types';

import transactionsJson from './transactions.json';

export const transactions: Transaction[] = transactionsJson as Transaction[];
