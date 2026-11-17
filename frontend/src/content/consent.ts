export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_DAYS = 365;
export const CONSENT_STORAGE_KEY = 'marsea-consent';

export type ConsentCategory = 'analytics' | 'marketing';

export interface ConsentCategoryInfo {
  id: ConsentCategory | 'necessary';
  name: string;
  description: string;
}

export const CONSENT_CATEGORIES: ConsentCategoryInfo[] = [
  {
    id: 'necessary',
    name: 'Nevyhnutné',
    description:
      'Bez nich web nefunguje. Pamätajú si napríklad tvoju voľbu v tomto okne. Vypnúť sa nedajú.',
  },
  {
    id: 'analytics',
    name: 'Analytické',
    description:
      'Pomohli by nám zistiť, ktoré stránky a kurzy ľudí zaujímajú. Teraz žiadne nepoužívame.',
  },
  {
    id: 'marketing',
    name: 'Marketingové',
    description: 'Slúžili by na meranie reklám na sociálnych sieťach. Teraz žiadne nepoužívame.',
  },
];
