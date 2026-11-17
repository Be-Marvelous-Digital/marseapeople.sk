const MAILERLITE_FORM_URL =
  'https://assets.mailerlite.com/jsonp/2662778/forms/202675140333405926/subscribe';

export const MESSAGE_MAX_LENGTH = 1000;

export type InquirySource = 'dopyt' | 'vylet' | 'darcek' | 'kontakt';

export interface Inquiry {
  email: string;
  name: string;
  phone?: string;
  kurz?: string;
  program?: string;
  pocet_osob?: number;
  cena?: string;
  sprava?: string;
  zdroj: InquirySource;
}

interface MailerLiteResponse {
  success: boolean;
}

function submittedAt(now: Date): string {
  return now.toLocaleString('sk-SK', { timeZone: 'Europe/Bratislava' });
}

// odoslane changes on every submission, so the "Updated field" automation fires even for a repeated e-mail
function inquiryBody(inquiry: Inquiry, now: Date): URLSearchParams {
  const fields = Object.entries({ ...inquiry, odoslane: submittedAt(now) })
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([key, value]): [string, string] => [`fields[${key}]`, String(value).trim()]);
  return new URLSearchParams([...fields, ['ml-submit', '1'], ['anticsrf', 'true']]);
}

export async function sendInquiry(inquiry: Inquiry): Promise<boolean> {
  try {
    const response = await fetch(MAILERLITE_FORM_URL, {
      method: 'POST',
      body: inquiryBody(inquiry, new Date()),
      credentials: 'omit',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return false;
    const data = (await response.json()) as MailerLiteResponse;
    return data.success;
  } catch {
    return false;
  }
}
