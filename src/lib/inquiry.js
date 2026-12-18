import { brands } from '../data/brands.js';
import { EMAIL_PATTERN } from './email.js';

export const inquiryTypes = [
  { id: 'general', label: 'General inquiry' },
  { id: 'partnership', label: 'Partnership' },
  { id: 'distribution', label: 'Distribution and retail' },
  { id: 'products', label: 'Product or brand inquiry' },
  { id: 'privacy', label: 'Privacy inquiry' },
  { id: 'terms', label: 'Terms inquiry' },
];

export const fieldLimits = { name: 100, email: 254, phone: 28, message: 2000 };

export function validateInquiry(input) {
  const values = Object.fromEntries(
    [...Object.keys(fieldLimits), 'venture', 'type'].map((field) => [
      field,
      typeof input?.[field] === 'string' ? input[field].trim() : '',
    ]),
  );
  const errors = {};
  if (!values.name) errors.name = 'Enter your full name.';
  if (!EMAIL_PATTERN.test(values.email) || /[<>,;]/u.test(values.email)) errors.email = 'Enter one valid email address.';
  if (values.phone && (!/^\+?[0-9 ().-]+$/u.test(values.phone) || values.phone.replace(/\D/gu, '').length < 7)) {
    errors.phone = 'Enter a valid phone number or leave this field blank.';
  }
  if (values.venture && !brands.some(({ id }) => id === values.venture)) errors.venture = 'Select a venture from the list.';
  if (!inquiryTypes.some(({ id }) => id === values.type)) errors.type = 'Select an inquiry type.';
  if (values.message.length < 10) errors.message = 'Enter a message of at least 10 characters.';
  for (const [field, limit] of Object.entries(fieldLimits)) {
    if (values[field].length > limit) errors[field] = `Use ${limit} characters or fewer.`;
  }
  return { values, errors };
}

export function describeInquiry(values) {
  const type = inquiryTypes.find(({ id }) => id === values.type).label;
  const venture = brands.find(({ id }) => id === values.venture)?.name ?? 'KGT Ventures';
  return {
    subject: `${type} · ${venture}`,
    message: [
      `From: ${values.name}`,
      `Email: ${values.email}`,
      ...(values.phone ? [`Phone: ${values.phone}`] : []),
      `Venture: ${venture}`,
      `Inquiry type: ${type}`,
      '',
      values.message,
    ].join('\n'),
  };
}
