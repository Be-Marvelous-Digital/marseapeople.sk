import type { Metadata } from 'next';
import { SPORTS } from '@/content/sports';
import type { Sport } from '@/content/sports';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://marsea-people.vercel.app';
export const SITE_NAME = 'Marsea People';

export interface PageSeo {
  title: string;
  description: string;
  priority: number;
}

export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'Marsea People – kurzy vodných športov od 2012',
    description:
      'Freediving, potápanie, pumpfoil, wingfoil a paddleboard s inštruktormi Marsea a CitySurfers. Kurzy na Slovensku aj pri mori, výstroj požičiame.',
    priority: 1,
  },
  '/kurzy': {
    title: 'Kurzy vodných športov – 13 športov | Marsea People',
    description:
      '13 kurzov v troch vrstvách vody a kategórii Chladná hlava: od foilov po freediving a metódu Wima Hofa. Vyber si svoj ďalší zážitok.',
    priority: 0.9,
  },
  '/vylety': {
    title: 'Výlety a kempy pri mori | Marsea People',
    description:
      'Pumpfoil Fest, freediving, downwind a wing kempy, safari v Červenom mori, Dahab, výcvik z lode v Chorvátsku a plavby po Dunaji a Váhu.',
    priority: 0.8,
  },
  '/pribeh': {
    title: 'Príbeh a komunita Marsea + CitySurfers | Marsea People',
    description:
      'Od roku 2012 učíme pod hladinou, od 2020 lietame na pumpfoile. Spoznaj Tomáša Slávika, CitySurfers a 20 miest, kde nás nájdeš na Slovensku.',
    priority: 0.6,
  },
  '/galeria': {
    title: 'Galéria z vody – fotky a videá | Marsea People',
    description:
      'Fotky a videá z kurzov freedivingu, potápania, pumpfoilu a wingfoilu. Naše vlastné zábery zo sezón 2023 a 2024 aj z archívu Marsea.',
    priority: 0.5,
  },
  '/darcek': {
    title: 'Darčekový poukaz na vodné športy | Marsea People',
    description:
      'Neptune’s Ticket za 144 € je vstupenka na jeden z piatich zážitkov. Alebo darčekový poukaz na akúkoľvek sumu, platný 12 mesiacov na všetky kurzy a výlety.',
    priority: 0.7,
  },
  '/kontakt': {
    title: 'Kontakt – ozvi sa nám | Marsea People',
    description:
      'Zavolaj, napíš cez WhatsApp alebo e-mail. Odpovedáme do 24 hodín. Tomáš Slávik – MARSEA.SK, Sadová 200/30, Košeca. Tel. 0911 430 391.',
    priority: 0.6,
  },
  '/ochrana-osobnych-udajov': {
    title: 'Ochrana osobných údajov | Marsea People',
    description:
      'Aké osobné údaje spracúvame pri dopytoch a kurzoch, prečo a ako dlho, komu ich odovzdávame a aké máš práva podľa GDPR. Prevádzkovateľ MARSEA.SK, Košeca.',
    priority: 0.2,
  },
  '/cookies': {
    title: 'Zásady cookies | Marsea People',
    description:
      'Aké cookies a lokálne úložisko používa web Marsea People, na čo slúžia, ako dlho platia a ako môžeš svoj súhlas kedykoľvek zmeniť alebo odvolať.',
    priority: 0.2,
  },
};

export const PRIVATE_PATHS: string[] = [];

export function sportPath(sport: Sport): string {
  return `/kurz/${sport.id}`;
}

export function sportSeo(sport: Sport): PageSeo {
  return {
    title: `${sport.name} – kurz | Marsea People`,
    description: `${sport.tag} ${sport.intro}`.slice(0, 157).replace(/\s+\S*$/, '') + '…',
    priority: 0.8,
  };
}

export function allPublicPaths(): { path: string; seo: PageSeo }[] {
  return [
    ...Object.entries(PAGE_SEO).map(([path, seo]) => ({ path, seo })),
    ...SPORTS.map((sport) => ({ path: sportPath(sport), seo: sportSeo(sport) })),
  ];
}

export function buildMetadata(path: string, seo: PageSeo): Metadata {
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'sk_SK',
      siteName: SITE_NAME,
      url: path,
      title: seo.title,
      description: seo.description,
    },
    twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
  };
}

export function pageMetadata(path: keyof typeof PAGE_SEO): Metadata {
  return buildMetadata(path, PAGE_SEO[path]!);
}
