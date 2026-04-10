import React from 'react';
import { cn } from '@/lib/utils';

export default function PageWrapper({ children, className, noPadding = false }) {
  return (
    <main className={cn(
      'lg:ml-64 min-h-screen bg-[#faf5ff]',
      !noPadding && 'pt-[calc(3px+3px+3px+54px)] lg:pt-0 pb-20 lg:pb-0',
      className
    )}>
      <div className={cn(!noPadding && 'p-4 lg:p-6')}>
        {children}
      </div>
    </main>
  );
}
