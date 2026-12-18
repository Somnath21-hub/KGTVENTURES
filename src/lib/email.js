export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

function encodeMailPart(value) {
  return encodeURIComponent(value.replace(/[\uD800-\uDFFF]/gu, '\uFFFD'));
}

export function mailtoUrl(recipient, subject, message) {
  const singleLineSubject = subject.replace(/[\r\n]+/gu, ' ');
  const body = message.replace(/\r?\n/gu, '\r\n');
  return `mailto:${recipient}?subject=${encodeMailPart(singleLineSubject)}&body=${encodeMailPart(body)}`;
}
