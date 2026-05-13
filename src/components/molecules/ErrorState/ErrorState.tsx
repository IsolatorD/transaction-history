import { Button } from '../../atoms/Button';
import type { ErrorStateProps } from './ErrorState.interface';
import { ERROR_TITLE, RETRY_BUTTON_TEXT } from './ErrorState.constants';

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      <svg
        className="w-16 h-16 text-red-500 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p className="text-gray-900 text-lg font-medium mb-2">{ERROR_TITLE}</p>
      <p className="text-gray-600 text-sm mb-6">{message}</p>
      <Button onClick={onRetry}>{RETRY_BUTTON_TEXT}</Button>
    </div>
  );
}
