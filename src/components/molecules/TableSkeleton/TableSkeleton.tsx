import { Skeleton } from '../../atoms/Skeleton';
import type { TableSkeletonProps } from './TableSkeleton.interface';
import { DEFAULT_SKELETON_ROWS } from './TableSkeleton.constants';

export function TableSkeleton({ rows = DEFAULT_SKELETON_ROWS }: TableSkeletonProps) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex gap-4 px-6 py-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-5 flex-1" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-5 w-32" />
        </div>
      ))}
    </div>
  );
}
