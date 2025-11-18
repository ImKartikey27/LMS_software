import React from 'react';
import { Wave } from './wave';

interface WavyDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  reverse?: boolean; // New prop
  peekAmount?: number;
  shadow?: boolean;
}

export const WavyDivider: React.FC<WavyDividerProps> = ({
  topColor = '#000C66',
  bottomColor = '#7C3AED',
  flip = true,
  reverse = false,
  peekAmount = 12,
  shadow = true
}) => {
  // Shadow direction flips based on flip prop
  const shadowClass = shadow 
    ? (flip 
        ? 'drop-shadow-[0px_-2px_6px_rgba(0,0,0,0.45)]'
        : 'drop-shadow-[0px_2px_6px_rgba(0,0,0,0.45)]'
      )
    : '';

  return (
    <div className="relative h-[138px]">
      {/* Bottom layer (peeks out with shadow) */}
      <div 
        className={`absolute left-0 w-full z-0 ${shadowClass}`}
        style={{ top: flip ? `${peekAmount}px` : `-${peekAmount}px` }}
      >
        <Wave 
          fillColor={bottomColor} 
          flip={flip}
          reverse={reverse}
        />
      </div>
      
      {/* Top layer (main) */}
      <div className="absolute top-0 left-0 w-full z-10">
        <Wave 
          fillColor={topColor} 
          flip={flip}
          reverse={reverse}
        />
      </div>
    </div>
  );
};