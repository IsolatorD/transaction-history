import type { SkeletonProps } from './Skeleton.interface';
import { SKELETON_BASE_STYLES } from './Skeleton.constants';

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`${SKELETON_BASE_STYLES} ${className}`} />
  );
}
