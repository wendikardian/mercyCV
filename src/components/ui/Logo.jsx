import React from 'react';

/**
 * Mercedes-Benz Logo Component
 * Reusable SVG logo with customizable size and color
 */
export const MercedesLogo = ({
  className = '',
  size = 'md',
  variant = 'default', // 'default' | 'white' | 'black'
}) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  };

  const colors = {
    default: 'text-mercedes-black',
    white: 'text-white',
    black: 'text-black',
  };

  return (
    <svg
      className={`${sizes[size]} ${colors[variant]} ${className}`}
      viewBox="0 0 100 100"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mercedes-Benz Logo"
    >
      {/* Outer circle */}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      {/* Three-pointed star */}
      <path
        d="M50 10 L50 50 L85.36 71.34 L50 50 L14.64 71.34 L50 50 Z"
        fill="currentColor"
      />
      {/* Inner details for the star */}
      <polygon
        points="50,10 53,50 50,50"
        fill="currentColor"
      />
      <polygon
        points="50,10 47,50 50,50"
        fill="currentColor"
      />
      <polygon
        points="85.36,71.34 50,50 52,53"
        fill="currentColor"
      />
      <polygon
        points="14.64,71.34 50,50 48,53"
        fill="currentColor"
      />
    </svg>
  );
};

/**
 * Simplified Three-Point Star
 * Clean, modern version of the Mercedes star
 */
export const MercedesStar = ({
  className = '',
  size = 'md',
  variant = 'default',
}) => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };

  const colors = {
    default: 'text-mercedes-black',
    white: 'text-white',
    black: 'text-black',
    silver: 'text-mercedes-silver',
  };

  return (
    <svg
      className={`${sizes[size]} ${colors[variant]} transition-colors duration-300 ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mercedes-Benz"
    >
      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="46"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      {/* Three-pointed star */}
      <path
        d="M50 12 L50 50 M50 50 L83 73 M50 50 L17 73"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default MercedesLogo;
