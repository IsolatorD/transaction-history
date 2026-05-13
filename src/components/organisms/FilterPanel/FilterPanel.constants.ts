export const FILTER_PANEL_TEXT = {
  TITLE: 'Filtros',
  CLEAR_BUTTON: 'Limpiar filtros',
  SEARCH_LABEL: 'Buscar',
  SEARCH_PLACEHOLDER: 'Buscar por descripción, ID o cuenta...',
  TYPE_LABEL: 'Tipo',
  STATUS_LABEL: 'Estado',
  CURRENCY_LABEL: 'Moneda',
};

export const TYPE_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'credit', label: 'Crédito' },
  { value: 'debit', label: 'Débito' },
];

export const STATUS_OPTIONS = [
  { value: '', label: 'Todos' },
  { value: 'completed', label: 'Completado' },
  { value: 'pending', label: 'Pendiente' },
  { value: 'failed', label: 'Fallido' },
];

export const CURRENCY_OPTIONS = [
  { value: '', label: 'Todas' },
  { value: 'USD', label: 'USD' },
  { value: 'EUR', label: 'EUR' },
  { value: 'CLP', label: 'CLP' },
  { value: 'BTC', label: 'BTC' },
];
