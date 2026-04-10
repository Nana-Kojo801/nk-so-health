import React, { useEffect, useRef } from 'react';

export default function PregnancyProgressRing({ week = 0, totalWeeks = 40 }) {
  const progress = Math.min(week / totalWeeks, 1);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <div className="relative flex items-center justify-center">
      <svg width="160" height="160" className="progress-ring -rotate-90">
        {/* Background circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="10"
        />
        {/* Progress circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.5s ease-in-out' }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white rotate-0">
        <span className="text-4xl font-bold font-mono leading-none">{week}</span>
        <span className="text-sm text-white/80 font-medium leading-tight">of {totalWeeks}</span>
        <span className="text-xs text-white/70 mt-0.5">weeks</span>
      </div>
    </div>
  );
}
