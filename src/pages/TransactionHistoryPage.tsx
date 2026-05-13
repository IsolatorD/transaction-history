import { useState, useEffect } from 'react';
import { TransactionHistoryLayout } from '../components/templates/TransactionHistoryLayout';
import { TransactionHeader } from '../components/organisms/TransactionHeader';
import { FilterPanel } from '../components/organisms/FilterPanel';
import { TransactionTable } from '../components/organisms/TransactionTable';
import { Pagination } from '../components/molecules/Pagination';
import { TableSkeleton } from '../components/molecules/TableSkeleton';
import { ErrorState } from '../components/molecules/ErrorState';
import { EmptyState } from '../components/molecules/EmptyState';
import { useTransactions } from '../hooks/useTransactions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { exportToCSV } from '../utils/csvExport';
import { exportFilteredTransactions } from '../services/transactionService';
import { filtersToURLParams, urlParamsToFilters } from '../utils/urlParams';
import { DEFAULT_PAGE_SIZE } from '../constants/transaction.constants';
import type { TransactionFilters } from '../types/transaction';

export function TransactionHistoryPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useLocalStorage('transactionPageSize', DEFAULT_PAGE_SIZE);
  const [sortBy, setSortBy] = useState<'date' | 'amount' | undefined>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isExporting, setIsExporting] = useState(false);

  const [filters, setFilters] = useState<TransactionFilters>(() => {
    const params = new URLSearchParams(window.location.search);
    return urlParamsToFilters(params);
  });

  useEffect(() => {
    const params = filtersToURLParams(filters);
    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);
  }, [filters]);

  const { transactions, total, totalPages, isLoading, error, refetch } = useTransactions({
    page,
    pageSize,
    filters,
    sortBy,
    sortOrder,
  });

  const handleFilterChange = (newFilters: TransactionFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({});
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  };

  const handleSort = (column: 'date' | 'amount') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
    setPage(1);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const allTransactions = exportFilteredTransactions({
        page: 1,
        pageSize: 999999,
        filters,
        sortBy,
        sortOrder,
      });
      exportToCSV(allTransactions);
    } catch (err) {
      console.error('Error exporting CSV:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <TableSkeleton rows={pageSize} />
        </div>
      );
    }

    if (error) {
      return <ErrorState message={error} onRetry={refetch} />;
    }

    if (transactions.length === 0) {
      return <EmptyState />;
    }

    return (
      <>
        <TransactionTable
          transactions={transactions}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          pageSize={pageSize}
          total={total}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </>
    );
  };

  return (
    <TransactionHistoryLayout
      header={<TransactionHeader onExport={handleExport} isExporting={isExporting} />}
      filters={
        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      }
      content={renderContent()}
    />
  );
}
