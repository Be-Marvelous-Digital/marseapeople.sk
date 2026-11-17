import './ambient-bubbles.less';

interface AmbientBubblesProps {
  count?: number;
}

export const AmbientBubbles = ({ count = 16 }: AmbientBubblesProps) => (
  <div className="ambient-bubbles" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <span key={i} className="ambient-bubbles__bubble" />
    ))}
  </div>
);
