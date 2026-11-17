import { TripList } from '@/components/trips/trip-list/trip-list';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import './page-view.less';

export const VyletyView = () => (
  <main className="page-view">
    <div className="page-view__inner">
      <PageHeading eyebrow="— Výlety a kempy">
        Týždeň,
        <br />
        na ktorý
        <br />
        nezabudneš.
      </PageHeading>
      <TripList />
    </div>
  </main>
);
