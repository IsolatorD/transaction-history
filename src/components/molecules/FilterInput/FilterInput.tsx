import { Input } from '../../atoms/Input';
import type { FilterInputProps } from './FilterInput.interface';

export function FilterInput({ label, value, onChange, placeholder, type = 'text' }: FilterInputProps) {
  return (
    <Input
      label={label}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}
