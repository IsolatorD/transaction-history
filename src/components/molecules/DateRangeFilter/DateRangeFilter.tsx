import type { DateRangeFilterProps } from './DateRangeFilter.interface';
import { DATE_FROM_LABEL, DATE_TO_LABEL, DATE_RANGE_LABEL } from './DateRangeFilter.constants';

export function DateRangeFilter({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}: DateRangeFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-700">
        {DATE_RANGE_LABEL}
      </label>
      <div className="flex items-center gap-0 border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-1.5 text-sm border-0 focus:outline-none focus:ring-0"
          placeholder={DATE_FROM_LABEL}
        />
        <div className="flex-shrink-0 px-1.5 text-gray-400 text-xs border-l border-gray-300">→</div>
        <input
          type="date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
          className="flex-1 min-w-0 px-2 py-1.5 text-sm border-0 focus:outline-none focus:ring-0"
          placeholder={DATE_TO_LABEL}
        />
      </div>
    </div>
  );
}
