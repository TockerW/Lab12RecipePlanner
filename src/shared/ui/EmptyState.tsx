import type { ReactNode } from 'react';
import './EmptyState.scss';

interface EmptyStateProps {
  title: string;
  hint?: string;
  action?: ReactNode;
}

function EmptyState({ title, hint, action }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <p className="empty-state__title">{title}</p>
      {hint && <p className="empty-state__hint">{hint}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}

export default EmptyState;
