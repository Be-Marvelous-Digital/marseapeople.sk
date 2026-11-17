import { formatEur } from '@unite/contracts';
import {
  GIFT_VOUCHER,
  NEPTUNE_PRICE_CENTS,
  NEPTUNE_SPORTS,
  NEPTUNE_VOUCHER,
  VOUCHER_FACTS,
} from '@/content/gifts';
import { GiftCard } from '@/components/gift/gift-card/gift-card';
import { VoucherPreview } from '@/components/gift/voucher-preview/voucher-preview';
import { BookButton } from '@/components/ui/book-button/book-button';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import './page-view.less';
import './darcek-view.less';

const NEPTUNE_PRICE = formatEur(NEPTUNE_PRICE_CENTS);

export const DarcekView = () => (
  <main className="page-view">
    <div className="page-view__inner">
      <PageHeading eyebrow="— Darčeky">
        Daruj
        <br />
        zážitok.
      </PageHeading>
      <div className="darcek-view__grid">
        <GiftCard
          tone="coral"
          label="Neptune’s Ticket"
          price={NEPTUNE_PRICE}
          title={
            <>
              Jedna vstupenka,
              <br />
              päť zážitkov.
            </>
          }
          text="Obdarovaný si sám vyberie jeden šport z piatich:"
          revealDelay={0}
        >
          <ul className="gift-card__chips">
            {NEPTUNE_SPORTS.map((sport) => (
              <li key={sport} className="gift-card__chip">
                {sport}
              </li>
            ))}
          </ul>
          <VoucherPreview voucher={NEPTUNE_VOUCHER} />
          <BookButton
            variant="ink"
            size="lg"
            block
            options={{
              topic: {
                name: 'Neptune’s Ticket',
                priceCents: NEPTUNE_PRICE_CENTS,
                perPerson: false,
              },
            }}
          >
            <span>Objednať Neptune’s Ticket</span>
            <span aria-hidden="true">→</span>
          </BookButton>
        </GiftCard>
        <GiftCard
          tone="deep"
          label="Darčekový poukaz"
          price="od 5 €"
          title={
            <>
              Na akúkoľvek
              <br />
              sumu.
            </>
          }
          text="Poukaz platí na všetky kurzy, výlety aj kempy. Pošleme ho e-mailom ako PDF alebo vytlačený poštou, ako ti to viac vyhovuje."
          revealDelay={100}
        >
          <dl className="gift-card__facts">
            {VOUCHER_FACTS.map((fact) => (
              <div key={fact.label} className="gift-card__fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <VoucherPreview voucher={GIFT_VOUCHER} />
          <BookButton
            variant="paper"
            size="lg"
            block
            options={{
              topic: { name: 'Darčekový poukaz', priceCents: null, perPerson: false },
              note: 'Hodnota poukazu: … €. ',
            }}
          >
            <span>Objednať poukaz</span>
            <span aria-hidden="true">→</span>
          </BookButton>
        </GiftCard>
      </div>
    </div>
  </main>
);
