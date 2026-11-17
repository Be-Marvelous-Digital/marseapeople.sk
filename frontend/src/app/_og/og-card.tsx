import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { SITE_URL } from '@/config/seo';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/jpeg';

export const DEEP = '#0a2238';
export const PAPER = '#f3f6f7';
export const CORAL = '#ff6b3d';
export const OG_FOOTER = `${new URL(SITE_URL).host} · kurzy vodných športov od 2012`;

interface OgCardProps {
  eyebrow: string;
  title: string;
  image: string;
}

export async function loadArchivo(weight: number, width: number, text: string) {
  const query = `family=Archivo:wdth,wght@${width},${weight}&text=${encodeURIComponent(text)}`;
  const css = await fetch(`https://fonts.googleapis.com/css2?${query}`).then((res) => res.text());
  const url = /src: url\((.+?)\) format\('(opentype|truetype)'\)/.exec(css)?.[1];
  return url ? fetch(url).then((res) => res.arrayBuffer()) : null;
}

export const OgLogo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
    <svg width="56" height="56" viewBox="0 0 40 40" fill="none">
      <path
        d="M3 11c3.2-4.5 6.3-4.5 9.5 0s6.3 4.5 9.5 0 6.3-4.5 9.5 0 4.7 3 5.5 2"
        stroke={PAPER}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M3 22h34" stroke={CORAL} strokeWidth="3" strokeLinecap="round" />
      <circle cx="14" cy="31.5" r="3.6" stroke={PAPER} strokeWidth="2.4" />
      <circle cx="25" cy="35" r="1.9" fill={PAPER} />
    </svg>
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
      <span style={{ fontFamily: 'Archivo Display', fontSize: 26 }}>MARSEA</span>
      <span style={{ fontFamily: 'Archivo', fontSize: 24 }}>people</span>
    </div>
  </div>
);

export async function getImageSource(image: string): Promise<string> {
  if (!image.startsWith('/')) return image;
  // satori cannot decode webp and large originals slow the render, so normalise to a small jpeg
  const file = await sharp(join(process.cwd(), 'public', image.slice(1)))
    .rotate()
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 82 })
    .toBuffer();
  return `data:image/jpeg;base64,${file.toString('base64')}`;
}

// WhatsApp drops link previews whose image is larger than about 300 kB.
export async function toJpegResponse(image: ImageResponse): Promise<Response> {
  const png = Buffer.from(await image.arrayBuffer());
  const jpeg = await sharp(png).jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': OG_CONTENT_TYPE } });
}

export async function renderOgCard({ eyebrow, title, image }: OgCardProps) {
  const footer = OG_FOOTER;
  const [display, text, imageSource] = await Promise.all([
    loadArchivo(800, 125, `${title}MARSEA`),
    loadArchivo(500, 100, `${eyebrow.toUpperCase()}${footer}people`),
    getImageSource(image),
  ]);
  const fonts = [
    display && { name: 'Archivo Display', data: display, weight: 800 as const },
    text && { name: 'Archivo', data: text, weight: 500 as const },
  ].filter((font) => font !== null);

  const card = new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: DEEP,
        position: 'relative',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSource}
        alt=""
        width={1200}
        height={630}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage:
            'linear-gradient(180deg, rgba(6,19,33,0.55) 0%, rgba(6,19,33,0.15) 35%, rgba(6,19,33,0.92) 100%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          padding: '56px 64px',
          color: PAPER,
        }}
      >
        <OgLogo />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontFamily: 'Archivo',
              fontSize: 22,
              letterSpacing: 3,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: CORAL }} />
            {eyebrow.toUpperCase()}
          </div>
          <div
            style={{
              fontFamily: 'Archivo Display',
              fontSize: title.length > 18 ? 84 : 112,
              lineHeight: 0.9,
              letterSpacing: -3,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div style={{ fontFamily: 'Archivo', fontSize: 22, opacity: 0.75 }}>{footer}</div>
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
  return toJpegResponse(card);
}
