import { CONSENT_MAX_AGE_DAYS, CONSENT_VERSION } from '@/content/consent';
import type { ConsentCategory } from '@/content/consent';

export type ConsentChoices = Record<ConsentCategory, boolean>;

export interface StoredConsent {
  version: number;
  decidedAt: string;
  choices: ConsentChoices;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function isChoices(value: unknown): value is ConsentChoices {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.analytics === 'boolean' && typeof record.marketing === 'boolean';
}

export function parseStoredConsent(raw: string | null, now: Date): StoredConsent | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    const { version, decidedAt, choices } = data as Record<string, unknown>;
    if (version !== CONSENT_VERSION || typeof decidedAt !== 'string' || !isChoices(choices)) {
      return null;
    }
    const age = now.getTime() - new Date(decidedAt).getTime();
    if (!Number.isFinite(age) || age > CONSENT_MAX_AGE_DAYS * DAY_MS) return null;
    return { version, decidedAt, choices };
  } catch {
    return null;
  }
}

export function createStoredConsent(choices: ConsentChoices, now: Date): StoredConsent {
  return { version: CONSENT_VERSION, decidedAt: now.toISOString(), choices };
}
