const NBSP = '\u00a0';

const eurFormatter = new Intl.NumberFormat('sk-SK', { maximumFractionDigits: 2 });

export function formatEur(cents: number): string {
  return `${eurFormatter.format(cents / 100)}${NBSP}€`;
}

export function formatCredits(credits: number): string {
  return `${new Intl.NumberFormat('sk-SK').format(credits)}${NBSP}kr.`;
}

export function formatDate(date: Date): string {
  return `${date.getDate()}. ${date.getMonth() + 1}. ${date.getFullYear()}`;
}
