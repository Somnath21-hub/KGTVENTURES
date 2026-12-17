import { useEffect, useId, useRef, useState } from 'react';
import { EMAIL_PATTERN } from '../lib/email';
import Button from './Button';
import EmailDraft from './EmailDraft';

export default function NotifyForm({ brandName }) {
  const id = useId();
  const emailInput = useRef(null);
  const focusOnEdit = useRef(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready && focusOnEdit.current) {
      emailInput.current?.focus();
      focusOnEdit.current = false;
    }
  }, [ready]);

  function submit(event) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(email.trim() ? 'Enter an email address in the format name@example.com.' : 'Enter your email address.');
      emailInput.current?.focus();
      return;
    }
    setError('');
    setReady(true);
  }

  if (ready) {
    return (
      <EmailDraft
        subject={`${brandName} launch updates`}
        message={`Hello KGT Ventures,\n\nPlease notify me at ${email.trim()} when ${brandName} launches.\n\nThank you.`}
        onEdit={() => { focusOnEdit.current = true; setReady(false); }}
      />
    );
  }

  return (
    <form className="notify-form" onSubmit={submit} noValidate>
      <label htmlFor={id}>Your email address</label>
      <div className="notify-fields">
        <input
          ref={emailInput}
          className="field-input"
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          value={email}
          placeholder="you@example.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-help`}
          onChange={(event) => { setEmail(event.target.value); setError(''); }}
        />
        <Button type="submit">Prepare request</Button>
      </div>
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
      <p id={`${id}-help`} className="form-help">You’ll send the request from your email app.</p>
    </form>
  );
}
