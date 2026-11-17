import { IMAGES } from '@/content/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '../_og/og-card';

export const alt = '13 kurzov vodných športov';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: 'Kurzy a zážitky',
    title: '13 spôsobov, ako sa namočiť.',
    image: IMAGES.pump1,
  });
}
