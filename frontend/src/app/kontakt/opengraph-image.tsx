import { IMAGES } from '@/content/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '../_og/og-card';

export const alt = 'Kontakt Marsea People';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: 'Kontakt · 0911 430 391',
    title: 'Ozvi sa.',
    image: IMAGES.diveHome,
  });
}
