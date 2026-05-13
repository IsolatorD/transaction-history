import type { FetchParams, FetchResult, Transaction } from '../types/transaction';
import { mockTransactions } from '../data/mockTransactions';
import { API_DELAY_MS, ERROR_RATE } from '../constants/transaction.constants';

function applyFilters(transactions: Transaction[], filters: FetchParams['filters']): Transaction[] {
  return transactions.filter((transaction) => {
    if (filters.dateFrom) {
      const transactionDate = new Date(transaction.date);
      const fromDate = new Date(filters.dateFrom);
      if (transactionDate < fromDate) return false;
    }

    if (filters.dateTo) {
      const transactionDate = new Date(transaction.date);
      const toDate = new Date(filters.dateTo);
      toDate.setHours(23, 59, 59, 999);
      if (transactionDate > toDate) return false;
    }

    if (filters.type && transaction.type !== filters.type) {
      return false;
    }

    if (filters.status && transaction.status !== filters.status) {
      return false;
    }

    if (filters.currency && transaction.currency !== filters.currency) {
      return false;
    }

    if (filters.amountMin !== undefined && transaction.amount < filters.amountMin) {
      return false;
    }

    if (filters.amountMax !== undefined && transaction.amount > filters.amountMax) {
      return false;
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        transaction.description.toLowerCase().includes(searchLower) ||
        transaction.id.toLowerCase().includes(searchLower) ||
        transaction.accountOrigin.includes(searchLower) ||
        transaction.accountDestination.includes(searchLower)
      );
    }

    return true;
  });
}

function applySorting(
  transactions: Transaction[],
  sortBy?: 'date' | 'amount',
  sortOrder: 'asc' | 'desc' = 'desc'
): Transaction[] {
  if (!sortBy) return transactions;

  return [...transactions].sort((a, b) => {
    let comparison = 0;

    if (sortBy === 'date') {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
    } else if (sortBy === 'amount') {
      comparison = a.amount - b.amount;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });
}

export async function fetchTransactions(params: FetchParams): Promise<FetchResult> {
  await new Promise((resolve) => setTimeout(resolve, API_DELAY_MS));

  if (Math.random() < ERROR_RATE) {
    throw new Error('Error al cargar las transacciones. Por favor, intenta nuevamente.');
  }

  let filtered = applyFilters(mockTransactions, params.filters);

  filtered = applySorting(filtered, params.sortBy, params.sortOrder);

  const total = filtered.length;
  const totalPages = Math.ceil(total / params.pageSize);
  const start = (params.page - 1) * params.pageSize;
  const end = start + params.pageSize;
  const data = filtered.slice(start, end);

  return {
    data,
    total,
    page: params.page,
    pageSize: params.pageSize,
    totalPages,
  };
}

export function exportFilteredTransactions(params: FetchParams): Transaction[] {
  let filtered = applyFilters(mockTransactions, params.filters);
  filtered = applySorting(filtered, params.sortBy, params.sortOrder);
  return filtered;
}
