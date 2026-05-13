import type { TransactionFilters } from '../types/transaction';

export function filtersToURLParams(filters: TransactionFilters): URLSearchParams {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      params.set(key, String(value));
    }
  });

  return params;
}

export function urlParamsToFilters(params: URLSearchParams): TransactionFilters {
  const filters: TransactionFilters = {};

  const dateFrom = params.get('dateFrom');
  if (dateFrom) filters.dateFrom = dateFrom;

  const dateTo = params.get('dateTo');
  if (dateTo) filters.dateTo = dateTo;

  const type = params.get('type');
  if (type === 'credit' || type === 'debit') filters.type = type;

  const status = params.get('status');
  if (status === 'completed' || status === 'pending' || status === 'failed') {
    filters.status = status;
  }

  const currency = params.get('currency');
  if (currency === 'USD' || currency === 'EUR' || currency === 'CLP' || currency === 'BTC') {
    filters.currency = currency;
  }

  const amountMin = params.get('amountMin');
  if (amountMin) filters.amountMin = Number(amountMin);

  const amountMax = params.get('amountMax');
  if (amountMax) filters.amountMax = Number(amountMax);

  const search = params.get('search');
  if (search) filters.search = search;

  return filters;
}
