import type { Currency, TransactionType, TransactionStatus } from '../types/transaction';

export const CURRENCIES: Currency[] = ['USD', 'EUR', 'CLP', 'BTC'];

export const TRANSACTION_TYPES: TransactionType[] = ['credit', 'debit'];

export const TRANSACTION_STATUSES: TransactionStatus[] = ['completed', 'pending', 'failed'];

export const STATUS_LABELS: Record<TransactionStatus, string> = {
  completed: 'Completado',
  pending: 'Pendiente',
  failed: 'Fallido',
};

export const TYPE_LABELS: Record<TransactionType, string> = {
  credit: 'Crédito',
  debit: 'Débito',
};

export const CURRENCY_LABELS: Record<Currency, string> = {
  USD: 'USD',
  EUR: 'EUR',
  CLP: 'CLP',
  BTC: 'BTC',
};

export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

export const DEFAULT_PAGE_SIZE = 25;

export const SEARCH_DEBOUNCE_MS = 300;

export const API_DELAY_MS = 600;

export const ERROR_RATE = 0.1;
