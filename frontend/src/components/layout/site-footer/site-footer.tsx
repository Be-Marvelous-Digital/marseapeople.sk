import { CONTACT, NAV_ITEMS, SOCIAL_LINKS } from '@/content/contact';
import { ConsentSettingsButton } from '@/components/consent/consent-settings-button/consent-settings-button';
import { EnvelopeIcon } from '@/components/ui/envelope-icon/envelope-icon';
import { LocationPin } from '@/components/ui/location-pin/location-pin';
import { PhoneIcon } from '@/components/ui/phone-icon/phone-icon';
import { SocialIcon } from '@/components/ui/social-icon/social-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import { BrandMark } from '../brand-mark/brand-mark';
import './site-footer.less';

export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="site-footer__grid">
      <div className="site-footer__about">
        <div className="site-footer__brand">
          <BrandMark size="lg" />
          <span className="site-footer__wordmark">
            MARSEA <span className="site-footer__wordmark-sub">people</span>
          </span>
        </div>
        <p className="site-footer__tagline">
          Kurzy vodných športov nad hladinou, na nej aj pod ňou. Od 2012.
        </p>
      </div>
      <nav className="site-footer__column" aria-label="Pätička">
        <div className="site-footer__heading">Web</div>
        {NAV_ITEMS.map((item) => (
          <TransitionLink key={item.href} href={item.href} className="site-footer__link">
            {item.label}
          </TransitionLink>
        ))}
      </nav>
      <div className="site-footer__column">
        <div className="site-footer__heading">Kontakt</div>
        <a href={CONTACT.phoneHref} className="site-footer__icon-link">
          <PhoneIcon />
          {CONTACT.phone}
        </a>
        <a href={CONTACT.emailHref} className="site-footer__icon-link">
          <EnvelopeIcon />
          {CONTACT.email}
        </a>
        <a
          href={CONTACT.mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="site-footer__icon-link"
        >
          <LocationPin />
          {CONTACT.street}, Košeca
        </a>
      </div>
      <div className="site-footer__column">
        <div className="site-footer__heading">Sleduj nás</div>
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.network}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__icon-link"
          >
            <SocialIcon network={link.network} />
            {link.label}
          </a>
        ))}
      </div>
    </div>
    <div className="site-footer__bottom">
      <span>© 2026 Marsea People · {CONTACT.owner}</span>
      <span className="site-footer__legal">
        <TransitionLink href="/ochrana-osobnych-udajov" className="site-footer__credit">
          Ochrana osobných údajov
        </TransitionLink>
        <TransitionLink href="/cookies" className="site-footer__credit">
          Cookies
        </TransitionLink>
        <ConsentSettingsButton className="site-footer__consent">
          Nastavenia cookies
        </ConsentSettingsButton>
      </span>
      <span>
        Vytvorilo{' '}
        <a
          href="https://bemarvelousdigital.sk"
          target="_blank"
          rel="noopener"
          className="site-footer__credit"
        >
          Be Marvelous Digital
        </a>
      </span>
    </div>
  </footer>
);
