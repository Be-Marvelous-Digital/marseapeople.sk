'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '@/content/contact';
import { BookButton } from '@/components/ui/book-button/book-button';
import { EnvelopeIcon } from '@/components/ui/envelope-icon/envelope-icon';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import { BrandMark } from '../brand-mark/brand-mark';
import { MobileMenu } from '../mobile-menu/mobile-menu';
import { isNavActive, sportIdFromPath } from './site-header.helpers';
import './site-header.less';

export const SiteHeader = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transparent = pathname === '/' && !scrolled && !menuOpen;
  const sportId = sportIdFromPath(pathname);
  const bookOptions = sportId ? { sportId, step: 0 as const } : undefined;
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`site-header ${transparent ? 'site-header--transparent' : ''} ${menuOpen ? 'site-header--menu-open' : ''}`}
      >
        <TransitionLink
          href="/"
          className="site-header__brand"
          aria-label="Marsea People – domov"
          onClick={closeMenu}
        >
          <BrandMark />
          <span className="site-header__wordmark">
            <span className="site-header__wordmark-main">MARSEA</span>
            <span className="site-header__wordmark-sub">people</span>
          </span>
        </TransitionLink>
        <nav className="site-header__nav" aria-label="Hlavná navigácia">
          {NAV_ITEMS.map((item) => (
            <TransitionLink
              key={item.href}
              href={item.href}
              className={`site-header__link ${isNavActive(pathname, item.href) ? 'site-header__link--active' : ''}`}
            >
              {item.label}
            </TransitionLink>
          ))}
        </nav>
        <div className="site-header__actions">
          <BookButton options={bookOptions} size="sm" className="site-header__book">
            <EnvelopeIcon />
            <span className="site-header__book-full">Objednať kurz</span>
            <span className="site-header__book-short">Objednať</span>
          </BookButton>
          <button
            type="button"
            className="site-header__burger"
            aria-label={menuOpen ? 'Zavrieť menu' : 'Menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="site-header__burger-line" />
            <span className="site-header__burger-line" />
          </button>
        </div>
      </header>
      <MobileMenu open={menuOpen} bookOptions={bookOptions} onNavigate={closeMenu} />
    </>
  );
};
