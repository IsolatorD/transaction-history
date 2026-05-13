import type { TransactionFilters } from '../../../types/transaction';

export interface FilterPanelProps {
  filters: TransactionFilters;
  onFilterChange: (filters: TransactionFilters) => void;
  onClearFilters: () => void;
}
