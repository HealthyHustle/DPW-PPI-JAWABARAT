import React from 'react';

interface GedungSateArtworkProps {
  className?: string;
  opacityClass?: string;
}

export const GedungSateArtwork: React.FC<GedungSateArtworkProps> = ({
  className = '',
  opacityClass = 'opacity-100',
}) => {
  return (
    <div
      className={`pointer-events-none relative select-none ${opacityClass} ${className}`}
      aria-hidden="true"
    >
      {/* Background Warm Radial Glow & Golden Halo Ring behind the tower */}
      <svg
        viewBox="0 0 640 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="gsHaloGlow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#FFF4DF" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#FFFCF7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gsRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8A00" />
            <stop offset="65%" stopColor="#FFB52E" />
            <stop offset="100%" stopColor="#FFE7A3" />
          </linearGradient>
        </defs>

        <circle cx="325" cy="195" r="205" fill="url(#gsHaloGlow)" />
        <circle
          cx="320"
          cy="178"
          r="146"
          stroke="url(#gsRingGrad)"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.78"
          strokeDasharray="580 260"
        />
      </svg>

      {/* Real Gedung Sate Photograph (Sky Keyed & Harmonized) */}
      <img
        src="./assets/backgrounds/gedung-sate.png"
        alt=""
        className="relative z-10 h-auto w-full object-contain"
      />
    </div>
  );
};
