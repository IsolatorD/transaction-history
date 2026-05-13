import { Button } from '../../atoms/Button';
import type { TransactionHeaderProps } from './TransactionHeader.interface';
import { HEADER_TEXT } from './TransactionHeader.constants';

export function TransactionHeader({ onExport, isExporting = false }: TransactionHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{HEADER_TEXT.TITLE}</h1>
          <p className="mt-1 text-xs text-gray-600">
            {HEADER_TEXT.SUBTITLE}
          </p>
        </div>
        <Button onClick={onExport} disabled={isExporting}>
          {isExporting ? HEADER_TEXT.EXPORTING_BUTTON : HEADER_TEXT.EXPORT_BUTTON}
        </Button>
      </div>
    </div>
  );
}
