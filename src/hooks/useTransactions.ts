import { useState, useEffect, useCallback } from 'react';
import type { Transaction, TransactionFilters, FetchResult } from '../types/transaction';
import { fetchTransactions } from '../services/transactionService';
import { useDebounce } from './useDebounce';
import { SEARCH_DEBOUNCE_MS } from '../constants/transaction.constants';

interface UseTransactionsOptions {
  page: number;
  pageSize: number;
  filters: TransactionFilters;
  sortBy?: 'date' | 'amount';
  sortOrder?: 'asc' | 'desc';
}

interface UseTransactionsReturn {
  transactions: Transaction[];
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useTransactions(options: UseTransactionsOptions): UseTransactionsReturn {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const debouncedSearch = useDebounce(options.filters.search, SEARCH_DEBOUNCE_MS);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result: FetchResult = await fetchTransactions({
        page: options.page,
        pageSize: options.pageSize,
        filters: {
          ...options.filters,
          search: debouncedSearch,
        },
        sortBy: options.sortBy,
        sortOrder: options.sortOrder,
      });

      setTransactions(result.data);
      setTotal(result.total);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
      setTransactions([]);
      setTotal(0);
      setTotalPages(0);
    } finally {
      setIsLoading(false);
    }
  }, [
    options.page,
    options.pageSize,
    options.filters.dateFrom,
    options.filters.dateTo,
    options.filters.type,
    options.filters.status,
    options.filters.currency,
    options.filters.amountMin,
    options.filters.amountMax,
    debouncedSearch,
    options.sortBy,
    options.sortOrder,
  ]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    transactions,
    total,
    totalPages,
    isLoading,
    error,
    refetch: fetchData,
  };
}
