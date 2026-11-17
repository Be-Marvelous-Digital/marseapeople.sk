import { pageMetadata } from '@/config/seo';
import { HomeView } from '@/views/home-view';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <HomeView />;
}
