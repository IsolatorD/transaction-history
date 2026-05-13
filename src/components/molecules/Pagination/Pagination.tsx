import { Button } from '../../atoms/Button';
import { Select } from '../../atoms/Select';
import type { PaginationProps } from './Pagination.interface';
import { PAGINATION_TEXT, PAGE_SIZES } from './Pagination.constants';

export function Pagination({
  currentPage,
  totalPages,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 gap-3">
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
        <span className="text-xs sm:text-sm text-gray-700 text-center sm:text-left whitespace-nowrap">
          {PAGINATION_TEXT.SHOWING} {startItem}-{endItem} {PAGINATION_TEXT.OF} {total}
        </span>
        <Select
          value={String(pageSize)}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="w-full sm:w-auto"
        >
          {PAGE_SIZES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex-1 sm:flex-none"
        >
          {PAGINATION_TEXT.PREVIOUS}
        </Button>
        <span className="text-xs sm:text-sm text-gray-700 whitespace-nowrap px-2">
          {currentPage}/{totalPages}
        </span>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex-1 sm:flex-none"
        >
          {PAGINATION_TEXT.NEXT}
        </Button>
      </div>
    </div>
  );
}
