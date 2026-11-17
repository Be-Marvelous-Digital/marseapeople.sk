import { ImageResponse } from 'next/og';
import { LAYERS } from '@/content/sports';
import type { LayerId } from '@/content/sports';
import { layerIconShape } from '@/components/ui/layer-icon/layer-icon.helpers';
import {
  CORAL,
  DEEP,
  OG_FOOTER,
  OG_SIZE,
  OgLogo,
  PAPER,
  getImageSource,
  loadArchivo,
  toJpegResponse,
} from './og-card';

const ABYSS = '#061321';
const EYEBROW = '13 športov · 3 vrstvy + chladná hlava';
const CARD_OFFSET = 44;
interface LayerGlyphProps {
  id: LayerId;
}

const LayerGlyph = ({ id }: LayerGlyphProps) => {
  const { wave, mark, filled } = layerIconShape(id);
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
      <path d={wave} stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
      <path
        d={mark}
        stroke={CORAL}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? CORAL : 'none'}
      />
    </svg>
  );
};

const WAVE = 'M0 20c50-26 100-26 150 0s100 26 150 0 100-26 150 0 100 26 150 0';

const Waves = () => (
  <svg
    width="600"
    height="160"
    viewBox="0 0 600 160"
    fill="none"
    style={{ position: 'absolute', left: 0, bottom: 150 }}
  >
    {[0, 1, 2].map((index) => (
      <path
        key={index}
        d={WAVE}
        transform={`translate(${index * -40} ${20 + index * 44})`}
        stroke={PAPER}
        strokeOpacity={0.09 - index * 0.025}
        strokeWidth="2"
      />
    ))}
  </svg>
);

export async function renderSiteOgCard() {
  const layerText = LAYERS.map((layer) => layer.name).join('');
  const [display, text, images] = await Promise.all([
    loadArchivo(800, 125, 'Poďdovody.MARSEA'),
    loadArchivo(500, 100, `${EYEBROW.toUpperCase()}${OG_FOOTER}${layerText.toUpperCase()}people`),
    Promise.all(LAYERS.map((layer) => getImageSource(layer.image))),
  ]);
  const fonts = [
    display && { name: 'Archivo Display', data: display, weight: 800 as const },
    text && { name: 'Archivo', data: text, weight: 500 as const },
  ].filter((font) => font !== null);

  const card = new ImageResponse(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        height: '100%',
        color: PAPER,
        backgroundImage: `linear-gradient(160deg, ${DEEP} 0%, ${DEEP} 45%, ${ABYSS} 100%)`,
      }}
    >
      <Waves />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 600,
          padding: '56px 24px 52px 64px',
        }}
      >
        <OgLogo />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontFamily: 'Archivo',
              fontSize: 17,
              letterSpacing: 2.2,
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: CORAL }} />
            {EYEBROW.toUpperCase()}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'Archivo Display',
              fontSize: 96,
              lineHeight: 0.9,
              letterSpacing: -4,
            }}
          >
            <span>Poď</span>
            <span style={{ display: 'flex', whiteSpace: 'nowrap' }}>
              do vody<span style={{ color: CORAL }}>.</span>
            </span>
          </div>
          <div style={{ fontFamily: 'Archivo', fontSize: 18, opacity: 0.7, whiteSpace: 'nowrap' }}>
            {OG_FOOTER}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flex: 1, gap: 14, padding: '26px 28px 0 0' }}>
        {LAYERS.map((layer, index) => (
          <div
            key={layer.id}
            style={{
              position: 'relative',
              display: 'flex',
              flex: 1,
              height: 490,
              marginTop: index * CARD_OFFSET,
              overflow: 'hidden',
              borderRadius: 24,
              boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[index]}
              alt=""
              width={180}
              height={490}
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
                  'linear-gradient(180deg, rgba(6,19,33,0) 50%, rgba(6,19,33,0.9) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 18,
                right: 12,
                bottom: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontFamily: 'Archivo',
              }}
            >
              <LayerGlyph id={layer.id} />
              <span style={{ fontSize: 17, letterSpacing: 1.5 }}>{layer.name.toUpperCase()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>,
    { ...OG_SIZE, fonts },
  );
  return toJpegResponse(card);
}
