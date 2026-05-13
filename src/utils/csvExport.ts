import type { Transaction } from '../types/transaction';
import { formatDate } from './formatters';

export function exportToCSV(transactions: Transaction[]): void {
  const headers = [
    'ID',
    'Fecha',
    'Descripción',
    'Tipo',
    'Estado',
    'Monto',
    'Moneda',
    'Cuenta Origen',
    'Cuenta Destino',
  ];

  const rows = transactions.map((transaction) => [
    transaction.id,
    formatDate(transaction.date),
    transaction.description,
    transaction.type === 'credit' ? 'Crédito' : 'Débito',
    transaction.status === 'completed'
      ? 'Completado'
      : transaction.status === 'pending'
      ? 'Pendiente'
      : 'Fallido',
    transaction.amount.toString(),
    transaction.currency,
    transaction.accountOrigin,
    transaction.accountDestination,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  const today = new Date().toISOString().split('T')[0];
  link.setAttribute('href', url);
  link.setAttribute('download', `movimientos-${today}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
