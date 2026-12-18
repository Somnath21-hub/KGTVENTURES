import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { brands, findBrand } from '../data/brands';
import { siteConfig } from '../data/siteConfig';
import { describeInquiry, fieldLimits, inquiryTypes, validateInquiry } from '../lib/inquiry';
import Button from '../components/Button';
import Container from '../components/Container';
import EmailDraft from '../components/EmailDraft';
import SectionHeading from '../components/SectionHeading';

const ventureOptions = [{ id: '', label: 'KGT Ventures / no preference' }, ...brands.map(({ id, name }) => ({ id, label: name }))];
const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone number (optional)', type: 'tel', autoComplete: 'tel' },
  { name: 'venture', label: 'Interested venture', options: ventureOptions },
  { name: 'type', label: 'Inquiry type', options: [{ id: '', label: 'Select an inquiry type' }, ...inquiryTypes], required: true },
  { name: 'message', label: 'Message', rows: 6, required: true },
];

function ContactForm({ initialType, initialVenture }) {
  const id = useId();
  const [values, setValues] = useState({
    name: '', email: '', phone: '', venture: '', type: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [state, setState] = useState('editing');
  const requestId = useRef(null);
  const form = useRef(null);
  const success = useRef(null);
  const returningFromDraft = useRef(false);

  useEffect(() => {
    // The prerendered contact page is shared by every query string.
    if (initialVenture || initialType) {
      setValues((current) => ({ ...current, venture: initialVenture, type: initialType }));
    }
  }, [initialVenture, initialType]);

  useEffect(() => {
    if (state === 'sent') success.current?.focus();
    if (state === 'editing' && returningFromDraft.current) {
      returningFromDraft.current = false;
      form.current?.elements.namedItem('message')?.focus();
    }
  }, [state]);

  async function submit(event) {
    event.preventDefault();
    if (state === 'sending') return;
    const { values: normalized, errors: validation } = validateInquiry(values);
    const firstInvalid = fields.find(({ name }) => validation[name]);
    setErrors(validation);
    if (firstInvalid) {
      form.current.elements.namedItem(firstInvalid.name).focus();
      return;
    }

    const website = new FormData(event.currentTarget).get('website');
    requestId.current ??= window.crypto?.randomUUID?.();
    setError('');
    setState('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12_000);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...normalized, requestId: requestId.current, website }),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (response.status === 202 && result?.accepted === true) {
        setState('sent');
        return;
      }
      setErrors(result?.fields ?? {});
      setError(result?.error || 'Online inquiries are unavailable. You can send your message by email.');
    } catch {
      setError('We couldn’t confirm delivery. Retry the form or send your message by email.');
    } finally {
      window.clearTimeout(timeout);
    }
    setState('editing');
  }

  if (state === 'sent') {
    return (
      <div className="contact-confirmation" role="status">
        <CheckCircle2 size={28} aria-hidden="true" />
        <h3 ref={success} tabIndex={-1}>Thank you. Your inquiry has been accepted.</h3>
        <p>We’ll use {values.email.trim()} to respond.</p>
      </div>
    );
  }

  if (state === 'draft') {
    return <EmailDraft {...describeInquiry(validateInquiry(values).values)} onEdit={() => {
      returningFromDraft.current = true;
      setState('editing');
    }} />;
  }

  return (
    <form ref={form} className="contact-form" method="post" onSubmit={submit} noValidate aria-busy={state === 'sending'}>
      {fields.map(({ name, label, type, autoComplete, options, rows, required }) => {
        const Field = options ? 'select' : rows ? 'textarea' : 'input';
        const fieldId = `${id}-${name}`;
        return (
          <div key={name} className={`form-field form-field--${name}`}>
            <label htmlFor={fieldId}>{label}</label>
            <Field
              className="field-input"
              id={fieldId}
              name={name}
              type={Field === 'input' ? type || 'text' : undefined}
              rows={rows}
              autoComplete={autoComplete}
              required={required}
              maxLength={fieldLimits[name]}
              value={values[name]}
              disabled={state === 'sending'}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${fieldId}-error` : undefined}
              onChange={(event) => {
                requestId.current = null;
                setValues({ ...values, [name]: event.target.value });
                if (errors[name]) setErrors({ ...errors, [name]: '' });
              }}
            >
              {options?.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </Field>
            {errors[name] && <p id={`${fieldId}-error`} className="field-error" role="alert">{errors[name]}</p>}
          </div>
        );
      })}
      <div hidden><label>Leave empty <input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <div className="contact-actions">
        <Button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send inquiry'} <ArrowUpRight size={17} aria-hidden="true" /></Button>
        <p className="form-help">We use your details to respond to this inquiry.</p>
      </div>
      {error && (
        <div className="contact-feedback">
          <p role="alert">{error}</p>
          <button className="text-link" type="button" onClick={() => {
            if (Object.keys(validateInquiry(values).errors).length === 0) setState('draft');
            else setError('Complete the required fields to prepare your email draft.');
          }}>Prepare an email draft</button>
        </div>
      )}
    </form>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const topic = params.get('topic');
  const initialType = inquiryTypes.some(({ id }) => id === topic) ? topic : '';
  const initialVenture = findBrand(params.get('venture'))?.id ?? '';
  const { contact } = siteConfig;

  return (
    <section className="section page-start section--paper corporate-contact">
      <Container>
        <SectionHeading as="h1" eyebrow="Contact KGT Ventures" title="Get in touch."
          description="Talk to us about a partnership, distribution opportunity, or one of our ventures." />
        <div className="contact-layout">
          <div className="contact-form-panel">
            <h2>Send an inquiry</h2>
            <ContactForm key={`${initialType}/${initialVenture}`} initialType={initialType} initialVenture={initialVenture} />
          </div>
          <aside className="contact-aside">
            <h2>Contact details</h2>
            <dl>
              <div>
                <dt><Mail size={18} aria-hidden="true" /> Email</dt>
                <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              </div>
              <div>
                <dt><MapPin size={18} aria-hidden="true" /> Based in</dt>
                <dd>{contact.address}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
