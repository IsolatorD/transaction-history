import type { ReactNode } from 'react';

export interface TransactionHistoryLayoutProps {
  header: ReactNode;
  filters: ReactNode;
  content: ReactNode;
  pagination?: ReactNode;
}
