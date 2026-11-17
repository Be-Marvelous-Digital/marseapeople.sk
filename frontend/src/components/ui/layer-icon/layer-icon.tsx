import type { CategoryId } from '@/content/sports';
import { layerIconShape } from './layer-icon.helpers';
import './layer-icon.less';

interface LayerIconProps {
  layer: CategoryId;
  className?: string;
}

export const LayerIcon = ({ layer, className }: LayerIconProps) => {
  const { wave, mark, filled } = layerIconShape(layer);
  return (
    <svg
      className={`layer-icon ${className ?? ''}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d={wave} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        className="layer-icon__mark"
        d={mark}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? 'currentColor' : 'none'}
      />
    </svg>
  );
};
