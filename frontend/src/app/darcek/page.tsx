import { pageMetadata } from '@/config/seo';
import { DarcekView } from '@/views/darcek-view';

export const metadata = pageMetadata('/darcek');

export default function DarcekPage() {
  return <DarcekView />;
}
