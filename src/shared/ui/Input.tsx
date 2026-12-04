import type { ComponentProps } from 'react';
import './Input.scss';

interface InvalidProp {
  invalid?: boolean;
}

function controlClass(invalid?: boolean, extra?: string) {
  return ['control', invalid && 'control--invalid', extra].filter(Boolean).join(' ');
}

export function Input({ invalid, className, ...rest }: ComponentProps<'input'> & InvalidProp) {
  return <input className={controlClass(invalid, className)} aria-invalid={invalid} {...rest} />;
}

export function Textarea({
  invalid,
  className,
  ...rest
}: ComponentProps<'textarea'> & InvalidProp) {
  return (
    <textarea
      className={controlClass(invalid, `control--textarea${className ? ` ${className}` : ''}`)}
      aria-invalid={invalid}
      {...rest}
    />
  );
}

export function Select({ invalid, className, ...rest }: ComponentProps<'select'> & InvalidProp) {
  return <select className={controlClass(invalid, className)} aria-invalid={invalid} {...rest} />;
}
