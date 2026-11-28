import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  className = '',
}) => {
  const ink = variant === 'light' ? '#FFFFFF' : '#0F172A';
  const accent = variant === 'light' ? '#818CF8' : '#4F46E5';
  const frameBg = variant === 'light' ? '#1E293B' : '#FFFFFF';
  const frameBorder = variant === 'light' ? 'rgba(255,255,255,0.2)' : '#E2E6EE';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="30" height="30" rx="8.5" fill={frameBg} stroke={frameBorder} strokeWidth="1.25" />
        <path
          d="M8.5 10.5L14.8 22L19.4 13.6"
          stroke={ink}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.2 22L23.5 9.5"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23.5" cy="9.5" r="2.1" fill={accent} />
      </svg>
      {showWordmark && (
        <span
          className="font-display text-[20px] font-bold tracking-tight whitespace-nowrap"
          style={{ color: ink }}
        >
          Virel
        </span>
      )}
    </span>
  );
};
