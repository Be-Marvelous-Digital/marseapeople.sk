'use client';

import Image from 'next/image';
import { useAppDispatch } from '@/store';
import { openLightbox } from '@/store/slices/lightbox.slice';
import './photo-grid.less';

export interface PhotoGridItem {
  src: string;
  lightboxIndex: number;
}

interface PhotoGridProps {
  items: PhotoGridItem[];
  lightboxSet: string[];
  layout?: 'masonry' | 'square';
  tone?: 'dark' | 'light';
  revealStep?: number;
  label: string;
  className?: string;
  revealCount?: number;
}

export const PhotoGrid = ({
  items,
  lightboxSet,
  layout = 'masonry',
  tone = 'dark',
  revealStep = 80,
  label,
  className,
  revealCount = Infinity,
}: PhotoGridProps) => {
  const dispatch = useAppDispatch();
  return (
    <div className={`photo-grid photo-grid--${layout} photo-grid--${tone} ${className ?? ''}`}>
      {items.map((item, i) => (
        <button
          key={item.src}
          type="button"
          className="photo-grid__item"
          data-reveal={revealStep && i < revealCount ? String((i % 4) * revealStep) : undefined}
          onClick={() => dispatch(openLightbox({ images: lightboxSet, index: item.lightboxIndex }))}
        >
          <Image
            src={item.src}
            alt={`${label} – fotka ${i + 1}`}
            width={640}
            height={480}
            sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
            className="photo-grid__image"
          />
        </button>
      ))}
    </div>
  );
};
