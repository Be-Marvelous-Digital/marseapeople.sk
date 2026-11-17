import { GalleryBrowser } from '@/components/gallery/gallery-browser/gallery-browser';
import { VideoLinks } from '@/components/gallery/video-links/video-links';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import './page-view.less';

export const GaleriaView = () => (
  <main className="page-view page-view--dark">
    <div className="page-view__inner page-view__inner--wide">
      <GalleryBrowser title={<PageHeading>Galéria</PageHeading>} videos={<VideoLinks />} />
    </div>
  </main>
);
