import { CONTACT, SOCIAL_LINKS } from '@/content/contact';
import { IMAGES } from '@/content/images';
import { SITE_NAME, SITE_URL } from '@/config/seo';

const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'SportsActivityLocation',
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}${IMAGES.freediveHero}`,
  telephone: '+421911430391',
  email: CONTACT.email,
  foundingDate: '2012',
  founder: { '@type': 'Person', name: 'Tomáš Slávik' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.street,
    postalCode: '018 64',
    addressLocality: 'Košeca',
    addressCountry: 'SK',
  },
  sameAs: SOCIAL_LINKS.map((link) => link.href),
};

export const OrganizationJsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION) }}
  />
);
