import { DepthLayers } from '@/components/home/depth-layers/depth-layers';
import { Doubts } from '@/components/home/doubts/doubts';
import { GiftTeaser } from '@/components/home/gift-teaser/gift-teaser';
import { Hero } from '@/components/home/hero/hero';
import { HomeGallery } from '@/components/home/home-gallery/home-gallery';
import { InstructorClub } from '@/components/home/instructor-club/instructor-club';
import { Manifest } from '@/components/home/manifest/manifest';
import { Marquee } from '@/components/home/marquee/marquee';
import { Steps } from '@/components/home/steps/steps';
import { StoryTimeline } from '@/components/home/story-timeline/story-timeline';
import { Tasters } from '@/components/home/tasters/tasters';
import { TripsTeaser } from '@/components/home/trips-teaser/trips-teaser';

export const HomeView = () => (
  <main>
    <Hero />
    <Marquee />
    <Manifest />
    <DepthLayers />
    <Tasters />
    <Doubts />
    <Steps />
    <StoryTimeline />
    <InstructorClub />
    <TripsTeaser />
    <HomeGallery />
    <GiftTeaser />
  </main>
);
