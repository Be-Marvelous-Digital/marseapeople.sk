import type { LegalDocument as LegalDocumentData } from '@/content/legal';
import { LegalDocument } from '@/components/legal/legal-document/legal-document';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import './page-view.less';

interface LegalViewProps {
  eyebrow: string;
  title: string;
  document: LegalDocumentData;
}

export const LegalView = ({ eyebrow, title, document }: LegalViewProps) => (
  <main className="page-view">
    <div className="page-view__inner">
      <PageHeading eyebrow={eyebrow} size="l">
        {title}
      </PageHeading>
      <LegalDocument document={document} />
    </div>
  </main>
);
