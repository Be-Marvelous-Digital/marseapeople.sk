import { CONTACT } from '@/content/contact';

export function buildMailto(subject: string, lines: string[]): string {
  const body = lines.filter(Boolean).join('\n');
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
