import { SITE_NAME, SITE_URL, sportPath } from '@/config/seo';
import type { Sport } from '@/content/sports';

interface SportJsonLdProps {
  sport: Sport;
}

export const SportJsonLd = ({ sport }: SportJsonLdProps) => {
  const url = `${SITE_URL}${sportPath(sport)}`;
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: sport.name,
      description: `${sport.tag} ${sport.intro}`,
      url,
      image: `${SITE_URL}${sport.image}`,
      inLanguage: 'sk',
      provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      offers: sport.programs
        .filter((program) => program.priceCents !== null)
        .map((program) => ({
          '@type': 'Offer',
          name: program.name,
          price: ((program.priceCents ?? 0) / 100).toFixed(2),
          priceCurrency: 'EUR',
          category: 'Paid',
        })),
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        courseWorkload: sport.facts.find((fact) => fact.label === 'Dĺžka')?.value,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: sport.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Domov', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Kurzy', item: `${SITE_URL}/kurzy` },
        { '@type': 'ListItem', position: 3, name: sport.name, item: url },
      ],
    },
  ];
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
};
