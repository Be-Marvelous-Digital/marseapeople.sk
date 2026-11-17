import Image from 'next/image';
import { SPORTS } from '@/content/sports';
import { formatPrice, getLayer } from '@/helpers/sports';
import { BookButton } from '@/components/ui/book-button/book-button';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './tasters.less';

const TASTERS = SPORTS.flatMap((sport) =>
  sport.programs
    .map((program, programIndex) => ({ sport, program, programIndex }))
    .filter(({ program }) => program.taster),
);

export const Tasters = () => (
  <section className="tasters" aria-labelledby="tasters-title">
    <div className="tasters__head">
      <div className="tasters__heading">
        <Eyebrow>— Prvý krok</Eyebrow>
        <h2 id="tasters-title" className="tasters__title" data-reveal="60">
          Nevieš, kde
          <br />
          začať? <span className="tasters__accent">Ochutnaj.</span>
        </h2>
      </div>
      <p className="tasters__lead" data-reveal="120">
        Krátke ochutnávky bez skúseností. Pár hodín vo vode s inštruktorom a budeš vedieť, či je to
        tvoj šport.
      </p>
    </div>
    <div className="tasters__track">
      {TASTERS.map(({ sport, program, programIndex }, index) => (
        <article key={program.name} className="tasters__card" data-reveal={String(index * 70)}>
          <TransitionLink href={`/kurz/${sport.id}`} className="tasters__media">
            <Image
              src={sport.image}
              alt={`${sport.name} – ${program.name}`}
              fill
              sizes="21.25rem"
              className="tasters__image"
            />
            <span className="tasters__badge">{getLayer(sport.layer).name}</span>
          </TransitionLink>
          <div className="tasters__body">
            <div className="tasters__row">
              <h3 className="tasters__name">{program.name}</h3>
              <div className="tasters__price">{formatPrice(program.priceCents)}</div>
            </div>
            <div className="tasters__meta">{program.detail}</div>
            <BookButton options={{ sportId: sport.id, programIndex }} variant="ink" size="md" block>
              <span>Mám záujem</span>
              <span aria-hidden="true">→</span>
            </BookButton>
          </div>
        </article>
      ))}
    </div>
  </section>
);
