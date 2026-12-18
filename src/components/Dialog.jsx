import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { dialogStateChange } from '../lib/dialogEvents';

export default function Dialog({ labelledBy, className = '', onClose, onKeyDown, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const trigger = document.activeElement;
    dialog.showModal();
    document.dispatchEvent(new Event(dialogStateChange));
    return () => {
      dialog.close();
      document.dispatchEvent(new Event(dialogStateChange));
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`dialog ${className}`}
      data-lenis-prevent=""
      aria-labelledby={labelledBy}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
        }
      }}
    >
      <button className="icon-button dialog-close" type="button" aria-label="Close dialog" onClick={onClose}>
        <X size={20} aria-hidden="true" />
      </button>
      {children}
    </dialog>
  );
}
