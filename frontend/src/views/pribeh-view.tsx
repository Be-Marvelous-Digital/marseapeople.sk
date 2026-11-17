import { BrandStory } from '@/components/story/brand-story/brand-story';
import { BRAND_STORIES } from '@/content/story';
import { Founder } from '@/components/story/founder/founder';
import { PlacesList } from '@/components/story/places-list/places-list';
import { StoryIntro } from '@/components/story/story-intro/story-intro';

export const PribehView = () => (
  <main>
    <StoryIntro />
    {BRAND_STORIES.map((story, index) => (
      <BrandStory key={story.id} story={story} reversed={index % 2 === 1} />
    ))}
    <PlacesList />
    <Founder />
  </main>
);
