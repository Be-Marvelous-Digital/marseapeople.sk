import { pageMetadata } from '@/config/seo';
import { GaleriaView } from '@/views/galeria-view';

export const metadata = pageMetadata('/galeria');

export default function GaleriaPage() {
  return <GaleriaView />;
}
