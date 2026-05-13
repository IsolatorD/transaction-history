import type { BadgeProps } from './Badge.interface';
import { BADGE_VARIANT_STYLES } from './Badge.constants';

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${BADGE_VARIANT_STYLES[variant]}`}>
      {children}
    </span>
  );
}
