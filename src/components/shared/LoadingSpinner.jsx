import React from 'react';
import { cn } from '@/lib/utils';

export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'size-4', md: 'size-8', lg: 'size-12' };
  return (
    <div className={cn('flex items-center justify-center', className)}>
      <div className={cn('rounded-full border-4 border-purple-100 border-t-purple-600 animate-spin', sizes[size])} />
    </div>
  );
}
