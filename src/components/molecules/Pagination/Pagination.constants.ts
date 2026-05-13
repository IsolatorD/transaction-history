import { PAGE_SIZE_OPTIONS } from '../../../constants/transaction.constants';

export const PAGINATION_TEXT = {
  SHOWING: 'Mostrando',
  TO: 'a',
  OF: 'de',
  RESULTS: 'resultados',
  PAGE: 'Página',
  PER_PAGE: 'por página',
  PREVIOUS: 'Anterior',
  NEXT: 'Siguiente',
};

export const PAGE_SIZES = PAGE_SIZE_OPTIONS.map((size) => ({
  value: size,
  label: `${size} por página`,
}));
