import { SportGrid } from '@/components/sport/sport-grid/sport-grid';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import './page-view.less';

export const KurzyView = () => (
  <main className="page-view">
    <div className="page-view__inner">
      <PageHeading eyebrow="— Kurzy a zážitky">
        13 spôsobov,
        <br />
        ako sa namočiť.
      </PageHeading>
      <SportGrid />
    </div>
  </main>
);
