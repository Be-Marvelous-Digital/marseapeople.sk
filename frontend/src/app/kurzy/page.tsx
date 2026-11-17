import { pageMetadata } from '@/config/seo';
import { KurzyView } from '@/views/kurzy-view';

export const metadata = pageMetadata('/kurzy');

export default function KurzyPage() {
  return <KurzyView />;
}
