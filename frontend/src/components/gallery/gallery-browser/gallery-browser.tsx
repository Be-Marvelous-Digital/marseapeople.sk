'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { GALLERY, GALLERY_TABS } from '@/content/gallery';
import type { GalleryYear } from '@/content/gallery';
import { ChoiceChip } from '@/components/ui/choice-chip/choice-chip';
import { PhotoGrid } from '@/components/ui/photo-grid/photo-grid';
import './gallery-browser.less';

interface GalleryBrowserProps {
  title: ReactNode;
  videos: ReactNode;
}

export const GalleryBrowser = ({ title, videos }: GalleryBrowserProps) => {
  const [year, setYear] = useState<GalleryYear | 'all'>('all');
  const images = GALLERY.filter((image) => year === 'all' || image.year === year).map(
    (image) => image.src,
  );

  return (
    <>
      <div className="gallery-browser__head">
        {title}
        <div
          className="gallery-browser__tabs"
          data-reveal="80"
          role="group"
          aria-label="Filter podľa roku"
        >
          {GALLERY_TABS.map((tab) => (
            <ChoiceChip
              key={tab.id}
              tone="dark"
              selected={year === tab.id}
              onSelect={() => setYear(tab.id)}
            >
              {tab.label}
            </ChoiceChip>
          ))}
        </div>
      </div>
      {videos}
      <PhotoGrid
        key={year}
        items={images.map((src, lightboxIndex) => ({ src, lightboxIndex }))}
        lightboxSet={images}
        revealStep={0}
        label="Fotka z vody"
      />
    </>
  );
};
