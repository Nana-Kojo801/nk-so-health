import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Heart, AlertTriangle,
  Syringe, MoreHorizontal, Calendar,
  TrendingUp, Apple, Lightbulb, Users,
  Phone, User, Settings, X
} from 'lucide-react';
import { cn } from '@/lib/utils';

const mainItems = [
  { path: '/', icon: LayoutDashboard, label: 'Home', twi: 'Fie' },
  { path: '/pregnancy', icon: Heart, label: 'Pregnancy', twi: 'Awoɔ' },
  { path: '/danger-signs', icon: AlertTriangle, label: 'Danger', twi: 'Ɔhaw' },
  { path: '/immunisation', icon: Syringe, label: 'Vaccines', twi: 'Aduro' },
];

const moreItems = [
  { path: '/visits', icon: Calendar, label: 'ANC Visits', twi: 'Nhyiamu' },
  { path: '/growth', icon: TrendingUp, label: 'Growth', twi: 'Nkɔso' },
  { path: '/nutrition', icon: Apple, label: 'Nutrition', twi: 'Aduane' },
  { path: '/health-tips', icon: Lightbulb, label: 'Health Tips', twi: 'Nsɛm' },
  { path: '/chw', icon: Users, label: 'CHW', twi: 'Ɔkwankyerɛ' },
  { path: '/emergency', icon: Phone, label: 'Emergency', twi: 'Nkrante' },
  { path: '/profile', icon: User, label: 'Profile', twi: 'Me Ho' },
  { path: '/settings', icon: Settings, label: 'Settings', twi: 'Nhyehyɛe' },
];

function NavItem({ path, icon: Icon, label, twi, onClick }) {
  return (
    <NavLink
      to={path}
      end={path === '/'}
      onClick={onClick}
      className={({ isActive }) => cn(
        'flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all text-center min-w-0',
        isActive ? 'text-purple-700' : 'text-gray-500 hover:text-purple-600'
      )}
    >
      {({ isActive }) => (
        <>
          <div className={cn('p-1.5 rounded-full transition-all', isActive ? 'bg-purple-100' : '')}>
            <Icon className="size-5" />
          </div>
          <span className="text-[10px] font-medium leading-none">{label}</span>
        </>
      )}
    </NavLink>
  );
}

export default function BottomNav() {
  const [showMore, setShowMore] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Bottom nav bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-purple-100 z-40 safe-area-bottom">
        <div className="flex items-center justify-around px-2 py-1">
          {mainItems.map(item => (
            <NavItem key={item.path} {...item} />
          ))}
          <button
            onClick={() => setShowMore(!showMore)}
            className={cn(
              'flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all',
              showMore ? 'text-purple-700' : 'text-gray-500 hover:text-purple-600'
            )}
          >
            <div className={cn('p-1.5 rounded-full', showMore ? 'bg-purple-100' : '')}>
              {showMore ? <X className="size-5" /> : <MoreHorizontal className="size-5" />}
            </div>
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>

      {/* More sheet overlay */}
      {showMore && (
        <div className="lg:hidden fixed inset-0 z-50" onClick={() => setShowMore(false)}>
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5 safe-area-bottom"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-3 px-1">More options</h3>
            <div className="grid grid-cols-4 gap-2">
              {moreItems.map(item => (
                <NavItem key={item.path} {...item} onClick={() => setShowMore(false)} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
