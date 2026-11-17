import type { ReactElement } from 'react';
import type { SocialNetwork } from '@/content/contact';
import './social-icon.less';

interface SocialIconProps {
  network: SocialNetwork;
}

const Instagram = () => (
  <>
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
  </>
);

const TikTok = () => (
  <path
    d="M16.6 3c.3 2.3 1.7 3.8 3.9 4.1v3.1c-1.5 0-2.8-.4-3.9-1.2v6.2a5.4 5.4 0 1 1-5.4-5.4l.9.1v3.1a2.4 2.4 0 1 0 1.5 2.2V3h3Z"
    fill="currentColor"
  />
);

const Facebook = () => (
  <path
    d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z"
    fill="currentColor"
  />
);

const YouTube = () => (
  <path
    fillRule="evenodd"
    d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15l5.2-3L10 9v6Z"
    fill="currentColor"
  />
);

const ICONS: Record<SocialNetwork, () => ReactElement> = {
  instagram: Instagram,
  tiktok: TikTok,
  facebook: Facebook,
  youtube: YouTube,
};

export const SocialIcon = ({ network }: SocialIconProps) => {
  const Icon = ICONS[network];
  return (
    <svg className="social-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <Icon />
    </svg>
  );
};
