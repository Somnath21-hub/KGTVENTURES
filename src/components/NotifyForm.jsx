import { useId, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Button from './Button';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Client-side email signup form with accessible validation and confirmation state.
 * Styled for the obsidian-and-gold dark theme.
 */
export default function NotifyForm({
  brandName = 'Uphaarly',
  buttonLabel = 'Subscribe',
  placeholder = 'you@example.com',
  className = '',
}) {
  const inputId = useId();
  const feedbackId = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  if (submittedEmail) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`flex items-start gap-3 rounded-brand border border-accent/35 bg-white/[0.04] p-5 text-sm text-ink backdrop-blur-md ${className}`}
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
        <div>
          <p className="font-medium text-ink">You&apos;re on the list.</p>
          <p className="mt-1 font-light text-muted">
            We&apos;ll send a note to <span className="font-medium text-ink">{submittedEmail}</span>{' '}
            when {brandName} launches.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <div className="flex-1">
          <label htmlFor={inputId} className="sr-only">
            Email address
          </label>
          <input
            id={inputId}
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder={placeholder}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? feedbackId : undefined}
            className="w-full rounded-brand border border-white/15 bg-white/[0.04] px-4 py-3.5 font-sans text-sm text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none sm:text-base"
          />
        </div>
        <Button type="submit" variant="primary" className="shrink-0">
          {buttonLabel}
        </Button>
      </div>
      {error && (
        <p id={feedbackId} role="alert" className="mt-2.5 text-sm text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
