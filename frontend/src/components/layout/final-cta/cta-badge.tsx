const BADGE_TEXT = 'Nezáväzne · bez zálohy · odpoveď do 24 h · ';

export const CtaBadge = () => (
  <div className="final-cta__badge" aria-hidden="true">
    <svg className="final-cta__badge-ring" viewBox="0 0 120 120">
      <defs>
        <path id="cta-badge-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
      </defs>
      <text className="final-cta__badge-text" textLength="286" lengthAdjust="spacing">
        <textPath href="#cta-badge-path">{BADGE_TEXT.toUpperCase()}</textPath>
      </text>
    </svg>
    <span className="final-cta__badge-arrow">↗</span>
  </div>
);
