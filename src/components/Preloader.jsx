import { useEffect, useRef } from 'react';
import { dialogStateChange } from '../lib/dialogEvents';

const duration = 5000;

export default function Preloader({ onComplete }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.dispatchEvent(new Event(dialogStateChange));

    const timer = window.setTimeout(onComplete, duration);

    return () => {
      window.clearTimeout(timer);
      dialog.close();
      document.dispatchEvent(new Event(dialogStateChange));
    };
  }, [onComplete]);

  return (
    <dialog ref={dialogRef} className="site-preloader" aria-label="Loading KGT Ventures"
      onCancel={(event) => event.preventDefault()}>
      <div className="preloader-brand">
        <div className="preloader-emblem">
          <img src="/kgt-logo-384.webp" alt="" width={384} height={450} />
        </div>
        <div className="preloader-wordmark" aria-hidden="true">
          <span>KGT</span>
          <span>Ventures</span>
        </div>
      </div>
    </dialog>
  );
}
