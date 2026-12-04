import React from 'react';

interface FlipCardProps {
  isFlipped: boolean;
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

export const FlipCard: React.FC<FlipCardProps> = ({
  isFlipped,
  front,
  back,
  className = '',
}) => {
  return (
    <div
      className={`perspective-1200 h-full w-full ${className}`}
      data-flipped={isFlipped ? 'true' : 'false'}
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-out ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        <div
          className="backface-hidden absolute inset-0 h-full w-full"
          aria-hidden={isFlipped}
        >
          {front}
        </div>
        <div
          className="backface-hidden rotate-y-180 absolute inset-0 h-full w-full"
          aria-hidden={!isFlipped}
        >
          {back}
        </div>
      </div>
    </div>
  );
};
