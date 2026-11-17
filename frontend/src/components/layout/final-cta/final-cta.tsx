import Image from 'next/image';
import { CONTACT } from '@/content/contact';
import { IMAGES } from '@/content/images';
import { AmbientBubbles } from '@/components/ui/ambient-bubbles/ambient-bubbles';
import { BookButton } from '@/components/ui/book-button/book-button';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon/whatsapp-icon';
import { CtaBadge } from './cta-badge';
import './final-cta.less';

export const FinalCta = () => (
  <section className="final-cta" aria-labelledby="final-cta-title">
    <AmbientBubbles count={24} />
    <div className="final-cta__inner">
      <div className="final-cta__text">
        <Eyebrow tone="mist">Nezáväzný dopyt · neplatíš nič vopred</Eyebrow>
        <h2 id="final-cta-title" className="final-cta__title" data-reveal="60">
          Tak čo,
          <br />
          ideš do
          <br />
          vody?
        </h2>
        <div className="final-cta__actions" data-reveal="120">
          <BookButton size="xl">Idem, ozvite sa mi →</BookButton>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={pillClassName({ variant: 'outline-light', size: 'xl' })}
          >
            <WhatsAppIcon />
            WhatsApp {CONTACT.phone}
          </a>
        </div>
        <div className="final-cta__reply" data-reveal="180">
          <Image
            src={IMAGES.instructor}
            alt="Tomáš Slávik"
            width={48}
            height={48}
            className="final-cta__avatar"
          />
          <p className="final-cta__reply-text">
            <strong>Tomáš ti odpíše do 24 hodín.</strong> Výstroj požičiame, ty prines plavky a
            chuť.
          </p>
        </div>
      </div>
      <div className="final-cta__media" data-reveal="140">
        <div className="final-cta__photo final-cta__photo--main">
          <Image
            src={IMAGES.g1}
            alt="Wingfoiling na jazere"
            fill
            sizes="(max-width: 899px) 80vw, 30vw"
            className="final-cta__image"
          />
        </div>
        <div className="final-cta__photo final-cta__photo--small">
          <Image
            src={IMAGES.freediveTaste}
            alt="Freediving pod hladinou"
            fill
            sizes="(max-width: 899px) 40vw, 15vw"
            className="final-cta__image"
          />
        </div>
        <CtaBadge />
      </div>
    </div>
  </section>
);
