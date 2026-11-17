import Image from 'next/image';
import { CLUB_MEMBERS } from '@/content/home';
import { IMAGES } from '@/content/images';
import { Eyebrow } from '@/components/ui/eyebrow/eyebrow';
import { ClubTimer } from '../club-timer/club-timer';
import './instructor-club.less';

export const InstructorClub = () => (
  <section className="instructor-club" aria-label="Inštruktor a Golden 1-minute Club">
    <div className="instructor-club__grid">
      <figure className="instructor-club__card instructor-club__card--quote" data-reveal="0">
        <Eyebrow reveal={false}>Tvoj inštruktor</Eyebrow>
        <blockquote className="instructor-club__quote">
          „Voda ťa naučí pokoj, ktorý v hektickom svete chýba. Ja ti len ukážem, ako sa nadýchnuť.“
        </blockquote>
        <figcaption className="instructor-club__person">
          <Image
            src={IMAGES.instructor}
            alt="Tomáš Slávik"
            width={64}
            height={64}
            className="instructor-club__avatar"
          />
          <span>
            <span className="instructor-club__name">Tomáš Slávik</span>
            <span className="instructor-club__role">
              PADI inštruktor č. 305412 · inštruktor prvej pomoci · skipper
            </span>
          </span>
        </figcaption>
      </figure>
      <div className="instructor-club__card instructor-club__card--club" data-reveal="120">
        <div className="instructor-club__club-head">
          <Eyebrow tone="mist" reveal={false}>
            Golden 1-minute Club
          </Eyebrow>
          <div className="instructor-club__club-note">Rekord v nonstop pumpovaní</div>
        </div>
        <ClubTimer />
        <p className="instructor-club__club-text">
          Do klubu sa dostaneš, keď na pumpfoile vydržíš minútu bez dotyku vody. Zatiaľ sa to
          podarilo štyrom. Dvaja najmladší mali 12 rokov.
        </p>
        <ul className="instructor-club__members">
          {CLUB_MEMBERS.map((member) => (
            <li key={member.name} className="instructor-club__member">
              <div className="instructor-club__member-name">{member.name}</div>
              <div className="instructor-club__member-detail">{member.detail}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
