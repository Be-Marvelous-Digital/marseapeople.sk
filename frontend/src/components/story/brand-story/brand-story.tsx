import Image from 'next/image';
import { typo } from '@unite/contracts';
import type { BrandStory as BrandStoryData } from '@/content/story';
import './brand-story.less';

interface BrandStoryProps {
  story: BrandStoryData;
  reversed?: boolean;
}

export const BrandStory = ({ story, reversed = false }: BrandStoryProps) => (
  <section
    className={`brand-story ${reversed ? 'brand-story--reversed' : ''}`}
    aria-labelledby={`brand-story-${story.id}`}
  >
    <div className="brand-story__inner">
      <div className="brand-story__body" data-reveal="0">
        <Image
          src={story.logo.src}
          alt={story.logo.alt}
          width={story.logo.width}
          height={story.logo.height}
          className={`brand-story__logo brand-story__logo--${story.logo.shape}`}
        />
        <h2 id={`brand-story-${story.id}`} className="brand-story__title">
          {story.title}
        </h2>
        <p className="brand-story__text">{typo(story.text)}</p>
        <p className="brand-story__text brand-story__text--muted">{typo(story.note)}</p>
      </div>
      <div className="brand-story__media" data-reveal="100">
        <Image
          src={story.image}
          alt={story.imageAlt}
          fill
          sizes="(max-width: 899px) 100vw, 50vw"
          className="brand-story__image"
        />
      </div>
    </div>
  </section>
);
