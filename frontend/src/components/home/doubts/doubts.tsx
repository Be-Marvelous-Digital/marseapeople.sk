import { typo } from '@unite/contracts';
import { DOUBTS } from '@/content/home';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './doubts.less';

export const Doubts = () => (
  <section className="doubts" aria-labelledby="doubts-title">
    <div className="doubts__inner">
      <div className="doubts__head">
        <Eyebrow>— Obavy</Eyebrow>
        <h2 id="doubts-title" className="doubts__title" data-reveal="60">
          Nemusíš byť športovec. <span className="doubts__accent">Stačí prísť.</span>
        </h2>
      </div>
      <ul className="doubts__list">
        {DOUBTS.map((doubt, index) => (
          <li key={doubt.question} className="doubts__item" data-reveal={String((index % 3) * 70)}>
            <p className="doubts__question">„{doubt.question}“</p>
            <p className="doubts__answer">{typo(doubt.answer)}</p>
            <TransitionLink href={doubt.link.href} className="doubts__link">
              {doubt.link.label} →
            </TransitionLink>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
