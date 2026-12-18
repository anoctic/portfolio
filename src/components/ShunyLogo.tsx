import React from "react";

interface ShunyLogoProps {
  className?: string;
  size?: number;
}

/**
 * Geometric SVG logo placeholder for Shuny Group.
 * Swap the SVG paths below whenever you want to plug in your final brand mark.
 */
export function ShunyLogo({ className = "", size = 24 }: ShunyLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Shuny Group logo"
    >
      <circle
        cx="16"
        cy="16"
        r="11.5"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M8.5 23.5L23.5 8.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2.75" fill="currentColor" />
    </svg>
  );
}
