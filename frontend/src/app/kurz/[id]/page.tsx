import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata, sportPath, sportSeo } from '@/config/seo';
import { SPORTS } from '@/content/sports';
import { findSport } from '@/helpers/sports';
import { SportView } from '@/views/sport-view';
import { SportJsonLd } from './sport-json-ld';

export const dynamicParams = false;

interface SportPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return SPORTS.map((sport) => ({ id: sport.id }));
}

export async function generateMetadata({ params }: SportPageProps): Promise<Metadata> {
  const sport = findSport((await params).id);
  return sport ? buildMetadata(sportPath(sport), sportSeo(sport)) : {};
}

export default async function SportPage({ params }: SportPageProps) {
  const sport = findSport((await params).id);
  if (!sport) notFound();
  return (
    <>
      <SportView sport={sport} />
      <SportJsonLd sport={sport} />
    </>
  );
}
