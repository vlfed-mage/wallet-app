type TransactionType = 'Payment' | 'Credit';

interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  name: string;
  description: string;
  date: string;
  isPending: boolean;
  authorizedUser: string | null;
  iconColor: string;
  icon: string;
  cashbackPercent: number | null;
}

export type { Transaction, TransactionType };
