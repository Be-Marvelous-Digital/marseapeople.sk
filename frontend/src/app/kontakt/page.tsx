import { pageMetadata } from '@/config/seo';
import { KontaktView } from '@/views/kontakt-view';

export const metadata = pageMetadata('/kontakt');

export default function KontaktPage() {
  return <KontaktView />;
}
