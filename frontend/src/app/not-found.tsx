import type { Metadata } from 'next';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import '@/views/page-view.less';

export const metadata: Metadata = {
  title: 'Stránka sa nenašla',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="page-view">
      <div className="page-view__inner">
        <PageHeading eyebrow="— 404 · príliš hlboko" size="l">
          Tu už je
          <br />
          len tma.
        </PageHeading>
        <p>
          <TransitionLink href="/" className={pillClassName({ variant: 'coral', size: 'lg' })}>
            Späť na hladinu →
          </TransitionLink>
        </p>
      </div>
    </main>
  );
}
