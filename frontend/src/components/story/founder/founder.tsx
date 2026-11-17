import Image from 'next/image';
import { CREDENTIALS } from '@/content/story';
import { IMAGES } from '@/content/images';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import './founder.less';

export const Founder = () => (
  <section className="founder" aria-labelledby="founder-title">
    <div className="founder__inner">
      <div className="founder__media" data-reveal="0">
        <Image
          src={IMAGES.diveHome}
          alt="Potápanie s Marsea"
          fill
          sizes="(max-width: 899px) 100vw, 50vw"
          className="founder__image"
        />
      </div>
      <div className="founder__body" data-reveal="80">
        <Eyebrow reveal={false}>Marsea · od 2012</Eyebrow>
        <h2 id="founder-title" className="founder__title">
          Tomáš Slávik
        </h2>
        <p className="founder__text">
          Inštruktor potápania a freedivingu PADI č. 305412, inštruktor prvej pomoci a skipper.
          Zakladateľ Marsea, spoluzakladateľ CitySurfers a prvý člen Golden 1-minute Clubu.
        </p>
        <dl className="founder__credentials">
          {CREDENTIALS.map((credential) => (
            <div key={credential.label} className="founder__credential">
              <dt>{credential.label}</dt>
              <dd className="founder__credential-value">{credential.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);
