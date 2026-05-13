import type { Transaction, Currency } from '../types/transaction';
import { CURRENCIES, TRANSACTION_TYPES, TRANSACTION_STATUSES } from '../constants/transaction.constants';

const descriptions = [
  'Transferencia bancaria',
  'Pago de servicios',
  'Compra en comercio',
  'Retiro cajero automático',
  'Depósito en efectivo',
  'Pago de tarjeta de crédito',
  'Transferencia internacional',
  'Pago de nómina',
  'Compra online',
  'Suscripción mensual',
  'Reembolso',
  'Pago de préstamo',
  'Inversión',
  'Dividendos',
  'Intereses bancarios',
  'Comisión bancaria',
  'Pago de impuestos',
  'Alquiler',
  'Compra de criptomonedas',
  'Venta de criptomonedas',
];

function generateAccountNumber(): string {
  return `${Math.floor(Math.random() * 9000 + 1000)}-${Math.floor(Math.random() * 900000 + 100000)}`;
}

function generateRandomDate(): string {
  const start = new Date(2024, 0, 1);
  const end = new Date(2026, 4, 12);
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
}

function generateAmount(currency: Currency): number {
  switch (currency) {
    case 'USD':
    case 'EUR':
      return Math.random() * 10000 + 10;
    case 'CLP':
      return Math.random() * 5000000 + 1000;
    case 'BTC':
      return Math.random() * 0.5 + 0.0001;
    default:
      return 0;
  }
}

export function generateMockTransactions(count: number = 200): Transaction[] {
  const transactions: Transaction[] = [];

  for (let i = 0; i < count; i++) {
    const currency = CURRENCIES[Math.floor(Math.random() * CURRENCIES.length)];
    const type = TRANSACTION_TYPES[Math.floor(Math.random() * TRANSACTION_TYPES.length)];
    const status = TRANSACTION_STATUSES[Math.floor(Math.random() * TRANSACTION_STATUSES.length)];

    transactions.push({
      id: `TXN-${String(i + 1).padStart(6, '0')}`,
      date: generateRandomDate(),
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      type,
      status,
      amount: generateAmount(currency),
      currency,
      accountOrigin: generateAccountNumber(),
      accountDestination: generateAccountNumber(),
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export const mockTransactions = generateMockTransactions(200);
