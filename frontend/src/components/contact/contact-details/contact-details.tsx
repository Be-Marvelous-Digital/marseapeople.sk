import { CONTACT, SOCIAL_LINKS } from '@/content/contact';
import { EnvelopeIcon } from '@/components/ui/envelope-icon/envelope-icon';
import { LocationPin } from '@/components/ui/location-pin/location-pin';
import { PhoneIcon } from '@/components/ui/phone-icon/phone-icon';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { SocialIcon } from '@/components/ui/social-icon/social-icon';
import './contact-details.less';

export const ContactDetails = () => (
  <div className="contact-details">
    <h1 className="contact-details__title" data-reveal="0">
      Ozvi sa.
    </h1>
    <p className="contact-details__lead" data-reveal="60">
      Najrýchlejšie to ide telefonicky alebo cez WhatsApp. Odpovedáme do 24 hodín. Ak sme práve vo
      vode, tak hneď, ako vylezieme.
    </p>
    <address className="contact-details__list" data-reveal="120">
      <a href={CONTACT.phoneHref} className="contact-details__row">
        <span className="contact-details__label">
          <PhoneIcon />
          Telefón
        </span>
        <span className="contact-details__value">{CONTACT.phone}</span>
      </a>
      <a href={CONTACT.emailHref} className="contact-details__row">
        <span className="contact-details__label">
          <EnvelopeIcon />
          E-mail
        </span>
        <span className="contact-details__value">{CONTACT.email}</span>
      </a>
      <a
        href={CONTACT.mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="contact-details__row contact-details__row--last"
      >
        <span className="contact-details__label">
          <LocationPin />
          Adresa
        </span>
        <span className="contact-details__value contact-details__value--address">
          {CONTACT.street}
          <br />
          {CONTACT.city}
        </span>
      </a>
    </address>
    <div className="contact-details__socials" data-reveal="140">
      <span className="contact-details__label">Sleduj nás</span>
      <div className="contact-details__social-links">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.network}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={pillClassName({ variant: 'outline', size: 'sm' })}
          >
            <SocialIcon network={link.network} />
            {link.label}
          </a>
        ))}
      </div>
    </div>
    <div className="contact-details__legal" data-reveal="160">
      {CONTACT.company} · IČO {CONTACT.ico} · DIČ {CONTACT.dic}
    </div>
  </div>
);
