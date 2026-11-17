import { IMAGES } from '@/content/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '../_og/og-card';

export const alt = 'Výlety a kempy pri mori';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: 'Výlety a kempy',
    title: 'Týždeň, na ktorý nezabudneš.',
    image: IMAGES.boat,
  });
}
