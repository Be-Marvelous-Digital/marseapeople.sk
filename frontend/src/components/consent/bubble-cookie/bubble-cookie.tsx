import './bubble-cookie.less';

export const BubbleCookie = () => (
  <svg className="bubble-cookie" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <mask id="bubble-cookie-bite">
      <rect width="64" height="64" fill="white" />
      <circle cx="53" cy="17" r="10" fill="black" />
      <circle cx="58" cy="29" r="6" fill="black" />
    </mask>
    <g mask="url(#bubble-cookie-bite)">
      <circle className="bubble-cookie__body" cx="31" cy="35" r="24" strokeWidth="2.5" />
      <path
        className="bubble-cookie__shine"
        d="M16 29a16 16 0 0 1 9-10"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle className="bubble-cookie__chip" cx="24" cy="40" r="3.6" strokeWidth="2" />
      <circle className="bubble-cookie__chip bubble-cookie__chip--coral" cx="37" cy="30" r="3" />
      <circle className="bubble-cookie__chip bubble-cookie__chip--fill" cx="36" cy="47" r="2.2" />
      <circle className="bubble-cookie__chip bubble-cookie__chip--coral" cx="45" cy="40" r="1.8" />
    </g>
    <circle className="bubble-cookie__crumb" cx="52" cy="14" r="2.6" strokeWidth="1.6" />
    <circle className="bubble-cookie__crumb bubble-cookie__crumb--late" cx="58" cy="22" r="1.6" />
  </svg>
);
