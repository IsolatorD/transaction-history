import { Select } from '../../atoms/Select';
import type { FilterSelectProps } from './FilterSelect.interface';

export function FilterSelect({ label, value, onChange, options }: FilterSelectProps) {
  return (
    <Select label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </Select>
  );
}
