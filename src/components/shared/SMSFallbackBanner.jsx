import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function SMSFallbackBanner({ phone }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-3">
      <MessageSquare className="size-5 text-amber-600 shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-medium text-amber-800">SMS Fallback Available</p>
        <p className="text-xs text-amber-700 mt-0.5">
          If the app is unavailable, you can reach us via SMS at{' '}
          <a href={`sms:${phone}`} className="font-bold underline">{phone}</a>
        </p>
      </div>
    </div>
  );
}
