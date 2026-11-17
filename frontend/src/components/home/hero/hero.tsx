'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { typo } from '@unite/contracts';
import { HERO_SLIDES } from '@/content/home';
import { AmbientBubbles } from '@/components/ui/ambient-bubbles/ambient-bubbles';
import { BookButton } from '@/components/ui/book-button/book-button';
import { pillClassName } from '@/components/ui/pill-button/pill-button.helpers';
import { TransitionLink } from '@/components/ui/transition-link/transition-link';
import './hero.less';

const SLIDE_MS = 5600;

export const Hero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setActive((index) => (index + 1) % HERO_SLIDES.length),
      SLIDE_MS,
    );
    return () => clearInterval(timer);
  }, [active]);

  const slide = HERO_SLIDES[active]!;

  return (
    <section className="hero" aria-labelledby="hero-title">
      {HERO_SLIDES.map((item, index) => (
        <Image
          key={item.image}
          src={item.image}
          alt={`${item.caption} – ${item.layer.toLowerCase()}`}
          fill
          priority={index === 0}
          fetchPriority={index === 0 ? 'high' : 'low'}
          sizes="100vw"
          className={`hero__slide hero__slide--${item.focus} ${index === active ? 'hero__slide--active' : ''}`}
        />
      ))}
      <div className="hero__shade" />
      <AmbientBubbles />
      <div className="hero__content">
        <div className="hero__kicker" data-reveal="100">
          <span className="hero__dot" />
          Kurzy vodných športov · od 2012
        </div>
        <h1 id="hero-title" className="hero__title" data-reveal="180">
          Poď do
          <br />
          vody.
        </h1>
        <div className="hero__bottom">
          <div className="hero__intro" data-reveal="300">
            <p className="hero__lead">
              {typo(
                'Kurzy freedivingu, potápania, foilu a paddleboardu pre začiatočníkov aj pokročilých. Učia ťa inštruktori, ktorí vo vode trávia viac času než na suchu.',
              )}
            </p>
            <div className="hero__actions">
              <BookButton size="lg">Poslať nezáväzný dopyt →</BookButton>
              <TransitionLink
                href="/kurzy"
                className={pillClassName({ variant: 'glass', size: 'lg' })}
              >
                Pozrieť kurzy
              </TransitionLink>
            </div>
          </div>
          <div className="hero__slider" data-reveal="420">
            <div className="hero__caption" aria-live="polite">
              <span>{slide.caption}</span>
              <span className="hero__caption-layer">{slide.layer}</span>
            </div>
            <div className="hero__dots">
              {HERO_SLIDES.map((item, index) => (
                <button
                  key={item.image}
                  type="button"
                  className={`hero__dot-button ${index === active ? 'hero__dot-button--active' : ''}`}
                  aria-label={`Snímka ${index + 1}: ${item.caption}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
