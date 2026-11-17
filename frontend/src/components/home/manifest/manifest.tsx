import { HOME_FACTS } from '@/content/home';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import './manifest.less';

export const Manifest = () => (
  <section className="manifest" aria-label="Kto sme">
    <Eyebrow className="manifest__eyebrow">— Kto sme</Eyebrow>
    <p className="manifest__text" data-reveal="80">
      Sme partia inštruktorov, potápačov a mestských surferov. Učíme ľudí{' '}
      <span className="manifest__accent">dýchať pod vodou,</span>{' '}
      <span className="manifest__accent">lietať nad ňou</span> a hlavne sa v nej cítiť ako doma.
    </p>
    <dl className="manifest__facts">
      {HOME_FACTS.map((fact, index) => (
        <div key={fact.value} className="manifest__fact" data-reveal={String(index * 90)}>
          <dt className="manifest__value">{fact.value}</dt>
          <dd className="manifest__label">{fact.label}</dd>
        </div>
      ))}
    </dl>
  </section>
);
