import { typo } from '@unite/contracts';
import type { Sport } from '@/content/sports';
import { Accordion } from '@/components/ui/accordion/accordion';
import { BookButton } from '@/components/ui/book-button/book-button';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import './sport-faq.less';

interface SportFaqProps {
  sport: Sport;
}

export const SportFaq = ({ sport }: SportFaqProps) => (
  <section className="sport-faq" aria-labelledby="sport-faq-title">
    <div className="sport-faq__head">
      <Eyebrow>— Obavy</Eyebrow>
      <h2 id="sport-faq-title" className="sport-faq__title" data-reveal="60">
        Váhaš? <span className="sport-faq__accent">Normálne.</span>
      </h2>
      <p className="sport-faq__lead" data-reveal="120">
        {typo(
          'Na čo sa ľudia pýtajú pred prvým kurzom. Ak tu tvoja otázka nie je, napíš ju do dopytu.',
        )}
      </p>
      <BookButton options={{ sportId: sport.id, step: 0 }} variant="ink" size="md">
        Poslať nezáväzný dopyt →
      </BookButton>
    </div>
    <div className="sport-faq__list" data-reveal="120">
      <Accordion items={sport.faq} />
    </div>
  </section>
);
