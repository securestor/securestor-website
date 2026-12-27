import React from 'react';

/** The SecureStor mark, in its colours for dark backgrounds. Decorative: put the product name beside it. */
const LogoMark: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <path
      d="M42 12.6 73 30.5 42 48.4 11 30.5Z"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M12 57.5 42 79.5 88 38.5"
      fill="none"
      stroke="#34d399"
      strokeWidth="16"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LogoMark;
