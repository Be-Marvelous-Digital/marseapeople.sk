'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { closeLightbox, stepLightbox } from '@/store/slices/lightbox.slice';
import './lightbox.less';

export const Lightbox = () => {
  const dispatch = useAppDispatch();
  const { images, index } = useAppSelector((state) => state.lightbox);
  const open = index >= 0 && images.length > 0;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dispatch(closeLightbox());
      if (event.key === 'ArrowRight') dispatch(stepLightbox(1));
      if (event.key === 'ArrowLeft') dispatch(stepLightbox(-1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, dispatch]);

  if (!open) return null;
  const src = images[index] ?? '';

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Galéria"
      data-lenis-prevent=""
    >
      <button
        type="button"
        className="lightbox__backdrop"
        aria-label="Zavrieť"
        onClick={() => dispatch(closeLightbox())}
      />
      <div className="lightbox__frame">
        <Image
          src={src}
          alt={`Fotka ${index + 1} z ${images.length}`}
          fill
          sizes="100vw"
          className="lightbox__image"
        />
      </div>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        aria-label="Predchádzajúca"
        onClick={() => dispatch(stepLightbox(-1))}
      >
        ←
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        aria-label="Ďalšia"
        onClick={() => dispatch(stepLightbox(1))}
      >
        →
      </button>
      <div className="lightbox__count">
        {index + 1} / {images.length}
      </div>
      <button
        type="button"
        className="lightbox__close"
        aria-label="Zavrieť"
        onClick={() => dispatch(closeLightbox())}
      >
        ✕
      </button>
    </div>
  );
};
