import { useEffect } from 'react';
import { useUiStore } from '../store/uiStore';
import type { ToastItem } from '../store/uiStore';
import { Button } from './Button';
import './Toast.scss';

const DURATION_MS = 3500;
const DURATION_WITH_ACTION_MS = 7000;

function Toast({ toast }: { toast: ToastItem }) {
  const dismissToast = useUiStore((state) => state.dismissToast);

  // Toast зникає сам; cleanup скасовує таймер при unmount.
  useEffect(() => {
    const timerId = window.setTimeout(
      () => dismissToast(toast.id),
      toast.action ? DURATION_WITH_ACTION_MS : DURATION_MS,
    );
    return () => window.clearTimeout(timerId);
  }, [toast.id, toast.action, dismissToast]);

  return (
    <div
      className={`toast toast--${toast.variant}`}
      role={toast.variant === 'error' ? 'alert' : 'status'}
    >
      <p className="toast__message">{toast.message}</p>
      {toast.action && (
        <Button
          variant="ghost"
          className="toast__action"
          onClick={() => {
            toast.action?.onClick();
            dismissToast(toast.id);
          }}
        >
          {toast.action.label}
        </Button>
      )}
    </div>
  );
}

/** Контейнер Toast-повідомлень (стан у Zustand-сховищі uiStore). */
export function ToastHost() {
  const toasts = useUiStore((state) => state.toasts);

  return (
    <div className="toast-host" aria-live="polite">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
