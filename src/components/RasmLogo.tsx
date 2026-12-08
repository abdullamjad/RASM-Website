import React from 'react';

interface RasmLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Custom vector Urdu calligraphy mark reading "رسم" (Rasm)
 * paired with wide-tracked "R A S M" underneath.
 */
export const RasmLogo: React.FC<RasmLogoProps> = ({ size = 'md', className = '' }) => {
  const dimensions = {
    sm: { svg: 'h-7 w-auto', text: 'text-[9px] tracking-[0.38em]' },
    md: { svg: 'h-9 w-auto', text: 'text-[10px] tracking-[0.42em]' },
    lg: { svg: 'h-16 w-auto', text: 'text-xs tracking-[0.5em]' },
  }[size];

  return (
    <span className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 132 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions.svg}
        aria-hidden="true"
      >
        {/* Decorative subtle calligraphic stroke: ر (Re) on the right */}
        <path
          d="M111 19C113.5 23.5 113.8 29.2 109.5 34.4C106.2 38.4 100.8 40.8 94.5 41.2"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M111.2 18.8C110.2 21.8 109.8 25.2 111.8 27.6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* س (Seen) flowing three-tooth cadence connecting into م (Meem) */}
        <path
          d="M89.5 23.2C87.2 27.2 83.2 28.4 80.5 25.6C79.4 24.4 79.2 22.8 79.4 21.8C77.5 26.2 73.5 27.8 70.2 25.4C69.1 24.5 68.7 23.1 68.8 22.1C66.6 26.8 61.5 28.5 55.2 28.3L43.5 28.2"
          stroke="currentColor"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* م (Meem) head loop & sweeping descending tail */}
        <path
          d="M43.5 28.2C40.5 28.2 37.8 26.4 37.2 23.8C36.6 21.1 38.8 18.8 41.6 19.2C44.5 19.6 45.8 22.6 44.2 25.6C42.5 28.8 36.2 29.8 31.8 31.8C26.4 34.2 24.8 39.2 25.6 47.5"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Delicate calligraphic accent tashkeel / nuqta flourish */}
        <path
          d="M66 13.5C68.5 12 71.5 11.4 74.5 11.8"
          stroke="#A68B5B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="98.5" cy="14" r="1.4" fill="#A68B5B" />
      </svg>
      <span
        className={`mt-1 font-serif font-medium uppercase leading-none text-current ${dimensions.text}`}
      >
        RASM
      </span>
    </span>
  );
};
