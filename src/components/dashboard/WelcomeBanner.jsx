import React from 'react';
import { getGreeting } from '@/lib/helpers';

export default function WelcomeBanner({ name, language = 'english' }) {
  const greeting = getGreeting(language);
  const hour = new Date().getHours();
  const emoji = hour >= 5 && hour < 12 ? '🌅' : hour >= 12 && hour < 17 ? '☀️' : '🌙';

  return (
    <div className="mb-5">
      <h1 className="text-xl font-bold text-[#1e1b4b]">
        {greeting}, {name || 'Mama'} {emoji}
      </h1>
      <p className="text-gray-500 text-sm mt-0.5">How are you feeling today?</p>
    </div>
  );
}
