import { IMAGES } from '@/content/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '../_og/og-card';

export const alt = 'Príbeh Marsea a CitySurfers';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: 'Príbeh a komunita',
    title: 'Marsea + CitySurfers = People.',
    image: IMAGES.g6,
  });
}
