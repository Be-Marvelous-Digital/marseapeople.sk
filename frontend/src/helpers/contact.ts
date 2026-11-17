const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;
const DOMESTIC_PHONE = /^0\d{9}$/;
const INTERNATIONAL_PHONE = /^\+\d{9,14}$/;

export const NAME_ERROR = 'Napíš meno, aspoň 2 znaky.';
export const EMAIL_ERROR = 'Zadaj platný e-mail, napríklad jana@email.sk.';
export const PHONE_ERROR = 'Zadaj telefón v tvare 0911 123 456 alebo +421 911 123 456.';

function compactPhone(value: string): string {
  return value.replace(/[\s\-()./]/g, '').replace(/^00/, '+');
}

export function isValidName(value: string): boolean {
  return value.trim().length > 1;
}

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return EMAIL_PATTERN.test(email) && !email.includes('..');
}

export function isValidPhone(value: string): boolean {
  const phone = compactPhone(value);
  return DOMESTIC_PHONE.test(phone) || INTERNATIONAL_PHONE.test(phone);
}

export function normalizePhone(value: string): string {
  const phone = compactPhone(value);
  return DOMESTIC_PHONE.test(phone) ? `+421${phone.slice(1)}` : phone;
}
