import { formatEur } from '@unite/contracts';
import { NEPTUNE_PRICE_CENTS } from '@/content/gifts';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './gift-teaser.less';

export const GiftTeaser = () => (
  <section className="gift-teaser" aria-labelledby="gift-teaser-title">
    <div className="gift-teaser__inner">
      <div className="gift-teaser__heading" data-reveal="0">
        <Eyebrow tone="inherit" reveal={false}>
          Neptune’s Ticket · {formatEur(NEPTUNE_PRICE_CENTS)}
        </Eyebrow>
        <h2 id="gift-teaser-title" className="gift-teaser__title">
          Jedna vstupenka.
          <br />
          Päť zážitkov.
        </h2>
      </div>
      <div className="gift-teaser__body" data-reveal="100">
        <p className="gift-teaser__text">
          Darček pre niekoho, kto vodu miluje, ale ešte nevie, čo ho chytí. Šport si vyberie
          obdarovaný.
        </p>
        <div>
          <TransitionLink href="/darcek" className={pillClassName({ variant: 'ink', size: 'lg' })}>
            Chcem darovať →
          </TransitionLink>
        </div>
      </div>
    </div>
  </section>
);
