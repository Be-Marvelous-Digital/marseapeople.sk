import { pageMetadata } from '@/config/seo';
import { PribehView } from '@/views/pribeh-view';

export const metadata = pageMetadata('/pribeh');

export default function PribehPage() {
  return <PribehView />;
}
