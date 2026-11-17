import { OG_CONTENT_TYPE, OG_SIZE } from './_og/og-card';
import { renderSiteOgCard } from './_og/site-og-card';

export const alt = 'Marsea People – kurzy vodných športov';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderSiteOgCard();
}
