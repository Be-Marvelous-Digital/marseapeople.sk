import type { ReactNode } from 'react';
import './gift-card.less';

interface GiftCardProps {
  tone: 'coral' | 'deep';
  label: string;
  price: string;
  title: ReactNode;
  text: string;
  children: ReactNode;
  revealDelay: number;
}

export const GiftCard = ({
  tone,
  label,
  price,
  title,
  text,
  children,
  revealDelay,
}: GiftCardProps) => (
  <article className={`gift-card gift-card--${tone}`} data-reveal={String(revealDelay)}>
    <div className="gift-card__meta">
      <span>{label}</span>
      <span>{price}</span>
    </div>
    <h2 className="gift-card__title">{title}</h2>
    <p className="gift-card__text">{text}</p>
    {children}
  </article>
);
