import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import './Dialog.scss';

interface DialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Нативний <dialog>: showModal() дає фокус усередині вікна, закриття через Escape
 * та затемнення фону. Вміст рендериться лише коли діалог відкритий,
 * тому стан форми скидається при кожному відкритті.
 */
function Dialog({ open, title, onClose, children }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Effect: синхронізує prop open з DOM-станом <dialog>.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // Клік по затемненню (сам <dialog>) закриває вікно.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <div className="dialog__content">
          <h2 className="dialog__title" id={titleId}>
            {title}
          </h2>
          {children}
        </div>
      )}
    </dialog>
  );
}

export default Dialog;
