import React from 'react';

interface WaveDividerProps {
  variant?: 'section' | 'footer';
  className?: string;
}

export const WaveDivider: React.FC<WaveDividerProps> = ({
  variant = 'section',
  className = '',
}) => {
  if (variant === 'footer') {
    return (
      <div
        className={`pointer-events-none relative w-full overflow-hidden leading-none ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-20 w-full sm:h-28 md:h-36"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveFooterWarm" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF4DF" />
              <stop offset="45%" stopColor="#FFE7A3" />
              <stop offset="100%" stopColor="#FFB52E" />
            </linearGradient>
            <linearGradient id="waveFooterGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFB52E" />
              <stop offset="100%" stopColor="#FF8A00" />
            </linearGradient>
          </defs>
          <path
            d="M0,45 C320,130 620,-10 980,68 C1190,114 1330,88 1440,56 L1440,150 L0,150 Z"
            fill="url(#waveFooterWarm)"
            opacity="0.7"
          />
          <path
            d="M0,74 C380,145 760,25 1120,86 C1260,110 1370,104 1440,86 L1440,150 L0,150 Z"
            fill="url(#waveFooterGold)"
            opacity="0.88"
          />
          <path
            d="M0,106 C360,146 760,64 1140,112 C1280,130 1380,124 1440,114 L1440,150 L0,150 Z"
            fill="#1E2028"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden leading-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-14 w-full sm:h-20 md:h-24"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveCreamRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFF4DF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#FFE7A3" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFB52E" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="waveAmberRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#FFB52E" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FF8A00" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M0,38 C280,102 640,4 1020,56 C1210,82 1340,68 1440,40 L1440,120 L0,120 Z"
          fill="url(#waveCreamRibbon)"
        />
        <path
          d="M0,72 C360,118 760,26 1130,78 C1270,98 1370,92 1440,76 L1440,120 L0,120 Z"
          fill="url(#waveAmberRibbon)"
        />
        <path
          d="M0,98 C390,124 820,66 1210,104 C1310,114 1390,112 1440,106 L1440,120 L0,120 Z"
          fill="#FFFCF7"
          opacity="0.7"
        />
      </svg>
    </div>
  );
};
