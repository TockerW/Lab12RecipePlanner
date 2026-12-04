import type { ReactNode } from 'react';
import './FormField.scss';

interface FormFieldProps {
  label: string;
  /** id поля: на нього посилається label та повідомлення про помилку. */
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

/** Повторно використовуваний блок «підпис + поле + помилка». */
function FormField({ label, htmlFor, error, hint, children }: FormFieldProps) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {hint && !error && <p className="form-field__hint">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
