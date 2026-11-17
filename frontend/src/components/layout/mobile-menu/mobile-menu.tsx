'use client';

import { CONTACT, NAV_ITEMS } from '@/content/contact';
import type { OpenBookingOptions } from '@/store/slices/booking.slice';
import { AmbientBubbles } from '@/components/ui/ambient-bubbles/ambient-bubbles';
import { BookButton } from '@/components/ui/book-button/book-button';
import { EnvelopeIcon } from '@/components/ui/envelope-icon/envelope-icon';
import { PhoneIcon } from '@/components/ui/phone-icon/phone-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './mobile-menu.less';

interface MobileMenuProps {
  open: boolean;
  bookOptions?: OpenBookingOptions;
  onNavigate: () => void;
}

export const MobileMenu = ({ open, bookOptions, onNavigate }: MobileMenuProps) => (
  <div
    id="mobile-menu"
    className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`}
    inert={!open}
    aria-hidden={!open}
  >
    <AmbientBubbles count={18} />
    <nav className="mobile-menu__nav" aria-label="Mobilná navigácia">
      {NAV_ITEMS.map((item) => (
        <TransitionLink
          key={item.href}
          href={item.href}
          className="mobile-menu__link"
          onClick={onNavigate}
        >
          {item.label}
        </TransitionLink>
      ))}
    </nav>
    <div className="mobile-menu__actions">
      <BookButton options={bookOptions} size="lg" block onOpen={onNavigate}>
        <EnvelopeIcon />
        <span>Objednať kurz</span>
      </BookButton>
      <a href={CONTACT.phoneHref} className="mobile-menu__call">
        <span className="mobile-menu__call-icon">
          <PhoneIcon />
        </span>
        <span className="mobile-menu__call-text">
          <span className="mobile-menu__call-label">Zavolaj nám</span>
          <span className="mobile-menu__call-number">{CONTACT.phone}</span>
        </span>
      </a>
      <a href={CONTACT.emailHref} className="mobile-menu__email">
        <EnvelopeIcon />
        {CONTACT.email}
      </a>
    </div>
  </div>
);
