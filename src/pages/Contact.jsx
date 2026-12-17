import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EMAIL_PATTERN } from '../lib/email';
import Button from '../components/Button';
import Container from '../components/Container';
import EmailDraft from '../components/EmailDraft';
import SectionHeading from '../components/SectionHeading';

const fields = [
  { name: 'name', label: 'Name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254 },
  { name: 'subject', label: 'Subject', maxLength: 120 },
  { name: 'message', label: 'Message', maxLength: 1200, minLength: 10 },
];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.subject.trim()) errors.subject = 'Enter a subject.';
  if (values.message.trim().length < 10) errors.message = 'Enter a message of at least 10 characters.';
  return errors;
}

function ContactForm({ initialSubject }) {
  const id = useId();
  const [values, setValues] = useState({ name: '', email: '', subject: initialSubject, message: '' });
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);
  const form = useRef(null);
  const focusOnEdit = useRef(false);

  useEffect(() => {
    if (!ready && focusOnEdit.current) {
      form.current?.elements.namedItem('name')?.focus();
      focusOnEdit.current = false;
    }
  }, [ready]);

  function submit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    const firstInvalid = fields.find(({ name }) => nextErrors[name]);
    setErrors(nextErrors);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid.name).focus();
      return;
    }
    setReady(true);
  }

  if (ready) {
    return (
      <EmailDraft
        subject={values.subject.trim()}
        message={`${values.message.trim()}\n\nFrom: ${values.name.trim()}\nReply to: ${values.email.trim()}`}
        onEdit={() => { focusOnEdit.current = true; setReady(false); }}
      />
    );
  }

  return (
    <form ref={form} className="contact-form" onSubmit={submit} noValidate>
      {fields.map(({ name, label, type, autoComplete, maxLength, minLength }) => {
        const Tag = name === 'message' ? 'textarea' : 'input';
        const fieldId = `${id}-${name}`;
        return (
          <div key={name} className={`form-field form-field--${name}`}>
            <label htmlFor={fieldId}>{label}</label>
            <Tag
              className="field-input"
              id={fieldId}
              name={name}
              type={Tag === 'input' ? type || 'text' : undefined}
              rows={Tag === 'textarea' ? 6 : undefined}
              autoComplete={autoComplete}
              required
              maxLength={maxLength}
              minLength={minLength}
              value={values[name]}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${fieldId}-error` : undefined}
              onChange={(event) => {
                setValues({ ...values, [name]: event.target.value });
                if (errors[name]) setErrors({ ...errors, [name]: '' });
              }}
            />
            {errors[name] && <p id={`${fieldId}-error`} className="field-error" role="alert">{errors[name]}</p>}
          </div>
        );
      })}
      <div className="contact-actions">
        <Button type="submit">Prepare email <ArrowUpRight size={17} aria-hidden="true" /></Button>
        <p className="form-help">You’ll send the message from your email app.</p>
      </div>
    </form>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const topic = params.get('topic');
  const initialSubject = topic === 'privacy' ? 'Privacy Inquiry' : topic === 'terms' ? 'Terms Inquiry' : '';
  const { contact } = siteConfig;

  return (
    <section className="section page-start">
      <Container>
        <SectionHeading as="h1" eyebrow="Contact" title="Get in touch." description="From craft partnerships to questions about our ventures, we’d love to hear from you." />
        <div className="contact-layout">
          <div className="contact-form-panel">
            <h2>Send an inquiry</h2>
            <ContactForm key={initialSubject} initialSubject={initialSubject} />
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
