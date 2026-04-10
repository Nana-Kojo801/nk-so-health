import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Globe } from 'lucide-react';
import NkɔsoLogo from '../shared/NkɔsoLogo';
import { Button } from '@/components/ui/button';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/pregnancy': 'Pregnancy Journey',
  '/visits': 'ANC Visits',
  '/danger-signs': 'Danger Signs',
  '/immunisation': 'Immunisation',
  '/growth': 'Growth Monitor',
  '/nutrition': 'Nutrition Guide',
  '/health-tips': 'Health Tips',
  '/chw': 'CHW Dashboard',
  '/emergency': 'Emergency',
  '/profile': 'My Profile',
  '/settings': 'Settings',
};

export default function TopBar({ language, onLanguageToggle, hasNotification }) {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'NkɔsoHealth';

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-purple-100 z-40">
      {/* Kente stripe */}
      <div className="kente-stripe">
        <div className="stripe-purple" />
        <div className="stripe-gold" />
        <div className="stripe-pink" />
      </div>

      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <NkɔsoLogo size={28} />
          <span className="font-bold text-[#1e1b4b] text-base">{title}</span>
        </div>

        <div className="flex items-center gap-1">
          {/* Language toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onLanguageToggle}
            className="text-purple-600 hover:bg-purple-50"
            title={`Switch to ${language === 'english' ? 'Twi' : 'English'}`}
          >
            <Globe className="size-4" />
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative text-gray-600 hover:bg-purple-50"
          >
            <Bell className="size-5" />
            {hasNotification && (
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-red-500" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
