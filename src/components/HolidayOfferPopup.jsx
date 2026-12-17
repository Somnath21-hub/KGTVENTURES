import { useId, useState } from 'react';
import { Copy } from 'lucide-react';
import Button from './Button';
import Dialog from './Dialog';

export default function HolidayOfferPopup({ onClose }) {
  const titleId = useId();
  const [feedback, setFeedback] = useState('');

  async function copyCode() {
    try {
      await navigator.clipboard.writeText('KGT30');
      setFeedback('Code copied.');
    } catch {
      setFeedback('Copy unavailable. Select the code to copy it manually.');
    }
  }

  return (
    <Dialog labelledBy={titleId} onClose={onClose} className="offer-dialog">
      <p className="eyebrow eyebrow--rule">Christmas special</p>
      <h2 id={titleId} className="section-title">30% off upcoming launches</h2>
      <p className="section-description">Use this holiday code on eligible launch offers.</p>
      <div className="promo-code">
        <code>KGT30</code>
        <Button variant="secondary" onClick={copyCode}><Copy size={16} aria-hidden="true" /> Copy code</Button>
      </div>
      <p className="copy-feedback" role="status">{feedback}</p>
      <Button href="#notify" onClick={onClose}>Go to launch updates</Button>
    </Dialog>
  );
}
