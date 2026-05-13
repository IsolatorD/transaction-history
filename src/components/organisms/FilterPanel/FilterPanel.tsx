import { Button } from '../../atoms/Button';
import { FilterInput } from '../../molecules/FilterInput';
import { FilterSelect } from '../../molecules/FilterSelect';
import { DateRangeFilter } from '../../molecules/DateRangeFilter';
import { AmountRangeFilter } from '../../molecules/AmountRangeFilter';
import type { TransactionFilters } from '../../../types/transaction';
import type { FilterPanelProps } from './FilterPanel.interface';
import {
  FILTER_PANEL_TEXT,
  TYPE_OPTIONS,
  STATUS_OPTIONS,
  CURRENCY_OPTIONS,
} from './FilterPanel.constants';

export function FilterPanel({ filters, onFilterChange, onClearFilters }: FilterPanelProps) {
  const updateFilter = <K extends keyof TransactionFilters>(
    key: K,
    value: TransactionFilters[K]
  ) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-900">{FILTER_PANEL_TEXT.TITLE}</h2>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          {FILTER_PANEL_TEXT.CLEAR_BUTTON}
        </Button>
      </div>

      <div className="space-y-3">
        <div>
          <FilterInput
            label={FILTER_PANEL_TEXT.SEARCH_LABEL}
            value={filters.search || ''}
            onChange={(value) => updateFilter('search', value)}
            placeholder={FILTER_PANEL_TEXT.SEARCH_PLACEHOLDER}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <DateRangeFilter
            dateFrom={filters.dateFrom || ''}
            dateTo={filters.dateTo || ''}
            onDateFromChange={(value) => updateFilter('dateFrom', value)}
            onDateToChange={(value) => updateFilter('dateTo', value)}
          />

          <FilterSelect
            label={FILTER_PANEL_TEXT.TYPE_LABEL}
            value={filters.type || ''}
            onChange={(value) => updateFilter('type', value as TransactionFilters['type'])}
            options={TYPE_OPTIONS}
          />

          <FilterSelect
            label={FILTER_PANEL_TEXT.STATUS_LABEL}
            value={filters.status || ''}
            onChange={(value) => updateFilter('status', value as TransactionFilters['status'])}
            options={STATUS_OPTIONS}
          />

          <FilterSelect
            label={FILTER_PANEL_TEXT.CURRENCY_LABEL}
            value={filters.currency || ''}
            onChange={(value) => updateFilter('currency', value as TransactionFilters['currency'])}
            options={CURRENCY_OPTIONS}
          />

          <AmountRangeFilter
            amountMin={filters.amountMin?.toString() || ''}
            amountMax={filters.amountMax?.toString() || ''}
            onAmountMinChange={(value) =>
              updateFilter('amountMin', value ? Number(value) : undefined)
            }
            onAmountMaxChange={(value) =>
              updateFilter('amountMax', value ? Number(value) : undefined)
            }
          />
        </div>
      </div>
    </div>
  );
}
