'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { TIMELINE } from '@/content/home';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import './story-timeline.less';

export const StoryTimeline = () => {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => setActive(Number((entry.target as HTMLElement).dataset.index))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    Array.from(list.children).forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="story-timeline" aria-labelledby="story-title">
      <div className="story-timeline__inner">
        <Eyebrow tone="mist">— Náš príbeh</Eyebrow>
        <h2 id="story-title" className="story-timeline__title" data-reveal="60">
          Začalo to
          <br />
          jedným nádychom.
        </h2>
        <div className="story-timeline__layout">
          <div className="story-timeline__visual">
            {TIMELINE.map((item, index) => (
              <Image
                key={item.year}
                src={item.image}
                alt={`${item.year} – ${item.title}`}
                fill
                sizes="(max-width: 899px) 100vw, 45vw"
                className={`story-timeline__image ${index === active ? 'story-timeline__image--active' : ''}`}
              />
            ))}
            <div className="story-timeline__year">{TIMELINE[active]!.year}</div>
          </div>
          <ol ref={listRef} className="story-timeline__list">
            {TIMELINE.map((item, index) => (
              <li
                key={item.year}
                data-index={index}
                className={`story-timeline__item ${index === active ? 'story-timeline__item--active' : ''}`}
              >
                <div className="story-timeline__item-year">{item.year}</div>
                <div className="story-timeline__item-body">
                  <h3 className="story-timeline__item-title">{item.title}</h3>
                  <p className="story-timeline__item-text">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
