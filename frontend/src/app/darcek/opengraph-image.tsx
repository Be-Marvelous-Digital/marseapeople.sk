import { IMAGES } from '@/content/images';
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from '../_og/og-card';

export const alt = 'Darčekový poukaz na vodné športy';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: 'Darčeky · Neptune’s Ticket',
    title: 'Daruj zážitok.',
    image: IMAGES.sup,
  });
}
