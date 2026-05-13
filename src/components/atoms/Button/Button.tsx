import type { ButtonProps } from './Button.interface';
import { BUTTON_BASE_STYLES, BUTTON_VARIANT_STYLES, BUTTON_SIZE_STYLES } from './Button.constants';

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BUTTON_BASE_STYLES} ${BUTTON_VARIANT_STYLES[variant]} ${BUTTON_SIZE_STYLES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
