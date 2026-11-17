import { pageMetadata } from '@/config/seo';
import { COOKIES } from '@/content/legal';
import { LegalView } from '@/views/legal-view';

export const metadata = pageMetadata('/cookies');

export default function CookiesPage() {
  return <LegalView eyebrow="— Cookies" title="Zásady cookies" document={COOKIES} />;
}
