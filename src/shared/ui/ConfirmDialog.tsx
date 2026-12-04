import { Button } from './Button';
import Dialog from './Dialog';
import './ConfirmDialog.scss';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  isPending?: boolean;
  /** Помилка попередньої спроби: користувач може натиснути кнопку ще раз. */
  error?: string | null;
  onConfirm: () => void;
  onClose: () => void;
}

function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  isPending = false,
  error,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} title={title} onClose={onClose}>
      <p className="confirm-dialog__message">{message}</p>
      {error && (
        <p className="confirm-dialog__error" role="alert">
          {error}
        </p>
      )}
      <div className="confirm-dialog__actions">
        <Button
          variant="danger"
          onClick={onConfirm}
          loading={isPending}
          loadingLabel="Виконується..."
        >
          {error ? 'Спробувати ще' : confirmLabel}
        </Button>
        <Button onClick={onClose} disabled={isPending}>
          Скасувати
        </Button>
      </div>
    </Dialog>
  );
}

export default ConfirmDialog;
