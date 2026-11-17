import './brand-mark.less';

interface BrandMarkProps {
  size?: 'md' | 'lg';
}

export const BrandMark = ({ size = 'md' }: BrandMarkProps) => (
  <svg
    className={`brand-mark brand-mark--${size}`}
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 11c3.2-4.5 6.3-4.5 9.5 0s6.3 4.5 9.5 0 6.3-4.5 9.5 0 4.7 3 5.5 2"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path className="brand-mark__line" d="M3 22h34" strokeWidth="3" strokeLinecap="round" />
    <circle cx="14" cy="31.5" r="3.6" stroke="currentColor" strokeWidth="2.4" />
    <circle cx="25" cy="35" r="1.9" fill="currentColor" />
  </svg>
);
