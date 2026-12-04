import type { ReactNode } from 'react';
import './Badge.scss';

interface BadgeProps {
  tone?: 'neutral' | 'accent' | 'warning' | 'danger';
  children: ReactNode;
}

function Badge({ tone = 'neutral', children }: BadgeProps) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export default Badge;
