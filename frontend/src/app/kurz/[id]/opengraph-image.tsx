import { SPORTS } from '@/content/sports';
import { getSport, getSportCategory } from '@/helpers/sports';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '../../_og/og-card';

export const alt = 'Kurz vodného športu – Marsea People';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return SPORTS.map((sport) => ({ id: sport.id }));
}

interface SportOgProps {
  params: Promise<{ id: string }>;
}

export default async function SportOpengraphImage({ params }: SportOgProps) {
  const sport = getSport((await params).id);
  const category = getSportCategory(sport);
  return renderOgCard({
    eyebrow: `Kurz · ${category.name}`,
    title: sport.name,
    image: sport.image,
  });
}
