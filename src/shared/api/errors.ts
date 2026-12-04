/** Помилка HTTP. status = 0 означає, що відповіді від сервера не було (мережа). */
export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

/** Клієнтська помилка: роль користувача не дозволяє виконати дію. */
export class PermissionError extends Error {
  constructor(message = 'Недостатньо прав для цієї дії.') {
    super(message);
    this.name = 'PermissionError';
  }
}

/** Скасований запит — це не помилка для користувача. */
export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function isAuthError(error: unknown): boolean {
  return error instanceof HttpError && (error.status === 401 || error.status === 403);
}

/** Централізована нормалізація помилок у зрозуміле повідомлення. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 0) {
      return 'Немає з’єднання із сервером. Перевірте інтернет і спробуйте ще раз.';
    }
    if (error.status === 401) return 'Потрібно увійти в систему. Можливо, сесія завершилась.';
    if (error.status === 403) return 'Недостатньо прав для цієї дії.';
    if (error.status === 404) return 'Ресурс не знайдено.';
    if (error.status >= 500) return 'Помилка сервера. Спробуйте пізніше.';
    return `Не вдалося виконати запит (код ${error.status}).`;
  }
  if (error instanceof Error) return error.message;
  return 'Сталася невідома помилка.';
}
