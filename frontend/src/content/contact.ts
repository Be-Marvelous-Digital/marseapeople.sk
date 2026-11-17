export const CONTACT = {
  phone: '0911 430 391',
  phoneHref: 'tel:+421911430391',
  email: 'info@marseapeople.sk',
  emailHref: 'mailto:info@marseapeople.sk',
  whatsappHref: 'https://wa.me/421911430391',
  street: 'Sadová 200/30',
  city: '018 64 Košeca',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Sadov%C3%A1%20200%2F30%2C%20018%2064%20Ko%C5%A1eca',
  owner: 'Tomáš Slávik',
  company: 'Tomáš Slávik – MARSEA.SK',
  ico: '37193937',
  dic: '1086059073',
};

export type SocialNetwork = 'instagram' | 'tiktok' | 'facebook' | 'youtube';

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

const MARSEA_PEOPLE_PROFILES: SocialLink[] = [
  { network: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/marseapeople/' },
  { network: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@marseapeople' },
  {
    network: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61566612805511',
  },
  { network: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@tomas-q2v6s' },
];

export const SOCIAL_LINKS = MARSEA_PEOPLE_PROFILES.filter((link) => link.href);

export function socialLink(network: SocialNetwork): SocialLink | undefined {
  return SOCIAL_LINKS.find((link) => link.network === network);
}

export const NAV_ITEMS = [
  { label: 'Kurzy', href: '/kurzy' },
  { label: 'Výlety a kempy', href: '/vylety' },
  { label: 'Príbeh', href: '/pribeh' },
  { label: 'Galéria', href: '/galeria' },
  { label: 'Darček', href: '/darcek' },
  { label: 'Kontakt', href: '/kontakt' },
];
