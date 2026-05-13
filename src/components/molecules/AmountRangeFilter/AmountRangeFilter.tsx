import type { AmountRangeFilterProps } from './AmountRangeFilter.interface';
import {
  AMOUNT_MIN_PLACEHOLDER,
  AMOUNT_MAX_PLACEHOLDER,
  AMOUNT_RANGE_LABEL,
} from './AmountRangeFilter.constants';

export function AmountRangeFilter({
  amountMin,
  amountMax,
  onAmountMinChange,
  onAmountMaxChange,
}: AmountRangeFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-700">
        {AMOUNT_RANGE_LABEL}
      </label>
      <div className="flex items-center gap-0 border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
        <input
          type="number"
          value={amountMin}
          onChange={(e) => onAmountMinChange(e.target.value)}
          placeholder={AMOUNT_MIN_PLACEHOLDER}
          min="0"
          step="0.01"
          className="flex-1 min-w-0 px-2 py-1.5 text-sm border-0 focus:outline-none focus:ring-0"
        />
        <div className="flex-shrink-0 px-1.5 text-gray-400 text-xs border-l border-gray-300">→</div>
        <input
          type="number"
          value={amountMax}
          onChange={(e) => onAmountMaxChange(e.target.value)}
          placeholder={AMOUNT_MAX_PLACEHOLDER}
          min="0"
          step="0.01"
          className="flex-1 min-w-0 px-2 py-1.5 text-sm border-0 focus:outline-none focus:ring-0"
        />
      </div>
    </div>
  );
}
