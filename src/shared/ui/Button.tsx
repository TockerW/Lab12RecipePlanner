import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import './Button.scss';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface ButtonOwnProps {
  variant?: Variant;
  /** Pending-стан: кнопка вимкнена, замість тексту — loadingLabel. */
  loading?: boolean;
  loadingLabel?: string;
}

function buildClassName(variant: Variant, loading: boolean, extra?: string) {
  return ['button', `button--${variant}`, loading && 'button--loading', extra]
    .filter(Boolean)
    .join(' ');
}

export function Button({
  variant = 'secondary',
  loading = false,
  loadingLabel = 'Зачекайте...',
  className,
  disabled,
  children,
  type = 'button',
  ...rest
}: ComponentProps<'button'> & ButtonOwnProps) {
  return (
    <button
      type={type}
      className={buildClassName(variant, loading, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}

export function ButtonLink({
  variant = 'secondary',
  className,
  ...rest
}: ComponentProps<typeof Link> & Pick<ButtonOwnProps, 'variant'>) {
  return <Link className={buildClassName(variant, false, className)} {...rest} />;
}
