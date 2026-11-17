const NBSP = '\u00a0';

const SHORT_WORD = /(?<=^|[\s(„])([aikosuvzAIKOSUVZ])\s+/g;
const NUMBER_UNIT = /(\d)\s+(€|%|m|min|hod|dní|dni|osoby|osôb|r\.)(?=[\s.,;:)]|$)/g;

export function typo(text: string): string {
  return text.replace(SHORT_WORD, `$1${NBSP}`).replace(NUMBER_UNIT, `$1${NBSP}$2`);
}

export function typoHtml(html: string): string {
  return html
    .split(/(<[^>]+>)/)
    .map((part) => (part.startsWith('<') ? part : typo(part)))
    .join('');
}
