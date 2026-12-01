import type { ImageLoaderProps } from 'next/image';

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (!src.startsWith('/images/')) return src;
  return `/_img/${width}${src.slice('/images'.length).replace(/\.(jpe?g|png|webp)$/i, '.webp')}`;
}
