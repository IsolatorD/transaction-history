import type { Transaction } from '../../../types/transaction';

export interface TransactionTableProps {
  transactions: Transaction[];
  sortBy?: 'date' | 'amount';
  sortOrder?: 'asc' | 'desc';
  onSort: (column: 'date' | 'amount') => void;
}
