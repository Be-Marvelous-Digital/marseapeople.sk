import { GALLERY, HOME_GALLERY_INDEXES } from '@/content/gallery';
import { socialLink } from '@/content/contact';
import { PhotoGrid } from '@/components/ui/photo-grid/photo-grid';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { SocialIcon } from '@/components/ui/social-icon/social-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './home-gallery.less';

const LIGHTBOX_SET = GALLERY.map((image) => image.src);
const ITEMS = HOME_GALLERY_INDEXES.map((index) => ({
  src: LIGHTBOX_SET[index]!,
  lightboxIndex: index,
}));

const YOUTUBE = socialLink('youtube');

export const HomeGallery = () => (
  <section className="home-gallery" aria-labelledby="home-gallery-title">
    <div className="home-gallery__inner">
      <div className="home-gallery__head">
        <h2 id="home-gallery-title" className="home-gallery__title" data-reveal="0">
          Z vody,
          <br />
          <span className="home-gallery__accent">nie z fotobanky.</span>
        </h2>
        <div className="home-gallery__actions" data-reveal="80">
          {YOUTUBE && (
            <a
              href={YOUTUBE.href}
              target="_blank"
              rel="noopener noreferrer"
              className={pillClassName({ variant: 'outline-light', size: 'md' })}
            >
              <SocialIcon network="youtube" />
              Videá na YouTube
            </a>
          )}
          <TransitionLink
            href="/galeria"
            className={pillClassName({ variant: 'paper', size: 'md' })}
          >
            Celá galéria →
          </TransitionLink>
        </div>
      </div>
      <PhotoGrid items={ITEMS} lightboxSet={LIGHTBOX_SET} label="Fotka z vody" />
    </div>
  </section>
);
