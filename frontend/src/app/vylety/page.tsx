import { pageMetadata } from '@/config/seo';
import { VyletyView } from '@/views/vylety-view';

export const metadata = pageMetadata('/vylety');

export default function VyletyPage() {
  return <VyletyView />;
}
