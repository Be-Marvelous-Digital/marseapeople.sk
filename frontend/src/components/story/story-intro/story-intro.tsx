import { typo } from '@unite/contracts';
import { PageHeading } from '@/components/ui/page-heading/page-heading';
import './story-intro.less';

export const StoryIntro = () => (
  <section className="story-intro">
    <div className="story-intro__inner">
      <PageHeading eyebrow="— Príbeh a komunita" tone="mist" size="l">
        Marsea +
        <br />
        CitySurfers =
        <br />
        <span className="story-intro__accent">People.</span>
      </PageHeading>
      <div className="story-intro__columns">
        <p className="story-intro__text" data-reveal="100">
          {typo(
            'Od roku 2012 učíme pod hladinou ako potápačské a freediverské centrum Marsea. V roku 2020 sme na Slovensku ako prví vyskočili z móla na pumpfoile. Z toho vznikol klub mestských surferov CitySurfers.',
          )}
        </p>
        <p className="story-intro__text story-intro__text--muted" data-reveal="160">
          {typo(
            'Dva weby, jeden e-shop a stále tí istí ľudia. Preto sme to spojili pod jedno meno: Marsea People. Pre všetkých, ktorým voda nedá pokoj.',
          )}
        </p>
      </div>
    </div>
  </section>
);
