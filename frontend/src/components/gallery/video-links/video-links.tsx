import { VIDEOS } from '@/content/gallery';
import { SocialIcon } from '@/components/ui/social-icon/social-icon';
import './video-links.less';

export const VideoLinks = () =>
  VIDEOS.length > 0 && (
    <ul className="video-links">
      {VIDEOS.map((video) => (
        <li key={video.href}>
          <a
            href={video.href}
            target="_blank"
            rel="noopener noreferrer"
            className="video-links__item"
          >
            <span className="video-links__icon">
              <SocialIcon network={video.network} />
            </span>
            <span className="video-links__text">
              <span className="video-links__title">{video.title}</span>
              <span className="video-links__subtitle">{video.subtitle}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
