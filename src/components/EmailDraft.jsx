import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { mailtoUrl } from '../lib/email';
import Button from './Button';

export default function EmailDraft({ subject, message, onEdit }) {
  const { email } = siteConfig.contact;
  const preview = useRef(null);
  const heading = useRef(null);
  const [feedback, setFeedback] = useState('');
  const details = `To: ${email}\nSubject: ${subject}\n\n${message}`;

  useEffect(() => heading.current?.focus(), []);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(details);
      setFeedback('Draft copied.');
    } catch {
      if (preview.current) {
        preview.current.open = true;
        preview.current.querySelector('textarea')?.select();
      }
      setFeedback('Copy unavailable. Copy the selected draft manually.');
    }
  }

  return (
    <div className="form-draft">
      <h3 ref={heading} tabIndex={-1}>Your email draft is ready</h3>
      <p>Open your email app to send it, or copy the draft into an email to {email}.</p>
      <div className="button-row">
        <Button href={mailtoUrl(email, subject, message)}>Open email app <ArrowUpRight size={17} aria-hidden="true" /></Button>
        <Button variant="secondary" onClick={copyDraft}><Copy size={17} aria-hidden="true" /> Copy draft</Button>
      </div>
      <p role="status">{feedback}</p>
      <details ref={preview}>
        <summary>View draft</summary>
        <textarea className="field-input" readOnly aria-label="Email draft" value={details} rows={6} />
      </details>
      <button type="button" className="text-link" onClick={onEdit}>Edit draft</button>
    </div>
  );
}
