import type { ReactNode } from 'react';
import { getErrorMessage } from '../api/errors';
import { Button } from './Button';
import EmptyState from './EmptyState';
import './QueryBoundary.scss';

interface QueryBoundaryProps {
  isPending: boolean;
  isError: boolean;
  error: unknown;
  onRetry: () => void;
  /** Запит успішний, але даних немає. */
  isEmpty?: boolean;
  emptyTitle?: string;
  emptyHint?: string;
  emptyAction?: ReactNode;
  children: ReactNode;
}

/** Єдине місце для loading / error (з повтором) / empty / success станів запиту. */
function QueryBoundary({
  isPending,
  isError,
  error,
  onRetry,
  isEmpty = false,
  emptyTitle = 'Нічого не знайдено.',
  emptyHint,
  emptyAction,
  children,
}: QueryBoundaryProps) {
  if (isPending) {
    return (
      <div className="query-boundary" role="status">
        <span className="query-boundary__spinner" aria-hidden="true" />
        <p className="query-boundary__text">Завантаження...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="query-boundary query-boundary--error" role="alert">
        <p className="query-boundary__text">Помилка завантаження.</p>
        <p className="query-boundary__hint">{getErrorMessage(error)}</p>
        <Button variant="primary" onClick={onRetry}>
          Спробувати ще
        </Button>
      </div>
    );
  }

  if (isEmpty) {
    return <EmptyState title={emptyTitle} hint={emptyHint} action={emptyAction} />;
  }

  return <>{children}</>;
}

export default QueryBoundary;
