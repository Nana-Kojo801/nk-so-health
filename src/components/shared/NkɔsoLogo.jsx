import React from 'react';

export default function NkɔsoLogo({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#db2777" />
        </linearGradient>
      </defs>
      {/* Stylized N forming a pregnant woman silhouette */}
      <path
        d="M8 32 L8 10 L16 22 L24 10 L24 32"
        stroke="url(#logoGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Belly curve */}
      <path
        d="M24 18 Q32 20 24 28"
        stroke="url(#logoGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Heart */}
      <path
        d="M19 7 C19 5.5 20.5 4.5 22 5.5 C23.5 4.5 25 5.5 25 7 C25 9 22 11 22 11 C22 11 19 9 19 7Z"
        fill="url(#logoGrad)"
      />
    </svg>
  );
}
