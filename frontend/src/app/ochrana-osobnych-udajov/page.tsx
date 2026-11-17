import { pageMetadata } from '@/config/seo';
import { PRIVACY } from '@/content/legal';
import { LegalView } from '@/views/legal-view';

export const metadata = pageMetadata('/ochrana-osobnych-udajov');

export default function PrivacyPage() {
  return <LegalView eyebrow="— GDPR" title="Ochrana osobných údajov" document={PRIVACY} />;
}
