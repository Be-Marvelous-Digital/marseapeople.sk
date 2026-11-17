'use client';

import { useEffect, useRef, useState } from 'react';
import { PhotoGrid } from '@/components/ui/photo-grid/photo-grid';
import { GALLERY_COLUMNS, GALLERY_ROWS, overflowClasses } from './sport-gallery.helpers';
import './sport-gallery.less';

interface SportGalleryProps {
  photos: string[];
  label: string;
}

const BURST_BUBBLES = 16;
const BURST_MS = 1800;

export const SportGallery = ({ photos, label }: SportGalleryProps) => {
  const [expanded, setExpanded] = useState(false);
  const [bursting, setBursting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const focusIndex = useRef<number | null>(null);

  useEffect(() => {
    if (!bursting) return;
    const timer = window.setTimeout(() => setBursting(false), BURST_MS);
    return () => window.clearTimeout(timer);
  }, [bursting]);

  useEffect(() => {
    if (!expanded || focusIndex.current === null) return;
    const items = rootRef.current?.querySelectorAll<HTMLElement>('.photo-grid__item');
    items?.[focusIndex.current]?.focus({ preventScroll: true });
  }, [expanded]);

  const expand = () => {
    const root = rootRef.current;
    const wrap = root?.querySelector<HTMLElement>('.sport-gallery__more-wrap');
    if (root && wrap) root.style.setProperty('--burst-origin', `${wrap.offsetTop}px`);
    const items = Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('.photo-grid__item') ?? [],
    );
    const firstHidden = items.findIndex((item) => item.offsetParent === null);
    focusIndex.current = firstHidden >= 0 ? firstHidden : null;
    setBursting(true);
    setExpanded(true);
  };

  const state = expanded ? 'sport-gallery--expanded' : 'sport-gallery--collapsed';

  return (
    <div
      ref={rootRef}
      className={['sport-gallery', state, ...overflowClasses(photos.length)].join(' ')}
    >
      <PhotoGrid
        items={photos.map((src, lightboxIndex) => ({ src, lightboxIndex }))}
        lightboxSet={photos}
        layout="square"
        tone="light"
        revealStep={70}
        revealCount={GALLERY_COLUMNS.mobile * GALLERY_ROWS}
        label={label}
      />
      {!expanded && (
        <div className="sport-gallery__more-wrap">
          <button type="button" className="sport-gallery__more" onClick={expand}>
            <span className="sport-gallery__more-bubbles" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Ponor sa hlbšie
            <span className="sport-gallery__more-count">všetkých {photos.length} fotiek</span>
          </button>
        </div>
      )}
      {bursting && (
        <div className="sport-gallery__burst" aria-hidden="true">
          {Array.from({ length: BURST_BUBBLES }, (_, index) => (
            <span key={index} className="sport-gallery__burst-bubble" />
          ))}
        </div>
      )}
    </div>
  );
};
