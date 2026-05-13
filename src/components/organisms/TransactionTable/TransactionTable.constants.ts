import type { TransactionStatus, TransactionType } from '../../../types/transaction';

export const STATUS_MAP: Record<TransactionStatus, { variant: 'success' | 'warning' | 'danger'; label: string }> = {
  completed: { variant: 'success', label: 'Completado' },
  pending: { variant: 'warning', label: 'Pendiente' },
  failed: { variant: 'danger', label: 'Fallido' },
};

export const TYPE_LABELS: Record<TransactionType, string> = {
  credit: 'Crédito',
  debit: 'Débito',
};
