'use client';

import Image from 'next/image';
import { useAppDispatch } from '@/store';
import { openLightbox } from '@/store/slices/lightbox.slice';
import './trip-photos.less';

interface TripPhotosProps {
  photos: string[];
  label: string;
}

const VISIBLE = 4;

export const TripPhotos = ({ photos, label }: TripPhotosProps) => {
  const dispatch = useAppDispatch();
  const rest = photos.length - VISIBLE;
  return (
    <ul className="trip-photos" aria-label={`Fotky – ${label}`}>
      {photos.slice(0, VISIBLE).map((src, index) => (
        <li key={src}>
          <button
            type="button"
            className="trip-photos__item"
            aria-label={`${label}, fotka ${index + 1} z ${photos.length}`}
            onClick={() => dispatch(openLightbox({ images: photos, index }))}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 899px) 25vw, 8rem"
              className="trip-photos__image"
            />
            {index === VISIBLE - 1 && rest > 0 && (
              <span className="trip-photos__more" aria-hidden="true">
                +{rest}
              </span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
};
