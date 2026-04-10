import React, { useEffect, useState } from 'react';
import NkɔsoLogo from './NkɔsoLogo';

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 200);
    const t2 = setTimeout(() => setPhase(2), 800);
    const t3 = setTimeout(() => setPhase(3), 1400);
    const t4 = setTimeout(() => {
      onDone?.();
    }, 2600);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#faf5ff] flex flex-col items-center justify-center z-[200]">
      <div className={`transition-all duration-700 ${phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
        <div className="logo-pulse">
          <NkɔsoLogo size={80} />
        </div>
      </div>

      <div className={`mt-4 transition-all duration-500 ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <h1 className="text-3xl font-bold text-center">
          <span className="text-purple-700">Nkɔso</span>
          <span className="text-pink-600">Health</span>
        </h1>
      </div>

      <div className={`mt-2 text-center transition-all duration-500 ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <p className="text-gray-600 text-sm">Growing together, safely.</p>
        <p className="text-purple-400 italic text-xs mt-1">Nkɔso na Ahoɔden</p>
      </div>

      {/* Decorative bottom stripe */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="h-1 bg-purple-600" />
        <div className="h-1 bg-amber-500" />
        <div className="h-1 bg-pink-600" />
      </div>
    </div>
  );
}
