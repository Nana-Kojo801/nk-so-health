import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Heart, Calendar, AlertTriangle,
  Syringe, TrendingUp, Apple, Lightbulb, Users,
  Phone, User, Settings
} from 'lucide-react';
import NkɔsoLogo from '../shared/NkɔsoLogo';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', twi: 'Dwumadie' },
  { path: '/pregnancy', icon: Heart, label: 'Pregnancy Journey', twi: 'Awoɔ Akwan' },
  { path: '/visits', icon: Calendar, label: 'ANC Visits', twi: 'Klinika Nhyiamu' },
  { path: '/danger-signs', icon: AlertTriangle, label: 'Danger Signs', twi: 'Ɔhaw Nsɛm' },
  { path: '/immunisation', icon: Syringe, label: 'Immunisation', twi: 'Tumi Aduro' },
  { path: '/growth', icon: TrendingUp, label: 'Growth Monitor', twi: 'Nkɔso Hwɛsoɔ' },
  { path: '/nutrition', icon: Apple, label: 'Nutrition Guide', twi: 'Aduane Nhyeso' },
  { path: '/health-tips', icon: Lightbulb, label: 'Health Tips', twi: 'Ahoɔden Nsɛm' },
  { path: '/chw', icon: Users, label: 'CHW Dashboard', twi: 'Ɔkwankyerɛ' },
  { path: '/emergency', icon: Phone, label: 'Emergency', twi: 'Nkrante' },
  { path: '/profile', icon: User, label: 'My Profile', twi: 'Me Ho Nsɛm' },
  { path: '/settings', icon: Settings, label: 'Settings', twi: 'Nhyehyɛe' },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-0 h-screen bg-white border-r border-purple-100/60 z-40">
      {/* Kente stripe at top */}
      <div className="kente-stripe">
        <div className="stripe-purple" />
        <div className="stripe-gold" />
        <div className="stripe-pink" />
      </div>

      {/* Logo */}
      <div className="px-5 py-4 border-b border-purple-100/60">
        <div className="flex items-center gap-3">
          <NkɔsoLogo size={36} />
          <div>
            <div className="text-base leading-tight">
              <span className="text-purple-700 font-bold">Nkɔso</span>
              <span className="text-pink-600 font-semibold">Health</span>
            </div>
            <p className="text-[10px] text-purple-400 italic mt-0.5">Nkɔso na Ahoɔden</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
        {navItems.map(({ path, icon: Icon, label, twi }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl group transition-all',
              isActive
                ? 'bg-purple-50 text-purple-700 border-l-[3px] border-purple-600'
                : 'text-gray-600 hover:bg-purple-50/60 hover:text-purple-700 border-l-[3px] border-transparent'
            )}
          >
            {({ isActive }) => (
              <>
                <Icon className={cn('size-4 shrink-0', isActive ? 'text-purple-600' : 'text-gray-400 group-hover:text-purple-500')} />
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-tight truncate">{label}</div>
                  <div className="text-[10px] italic text-purple-400 leading-tight">{twi}</div>
                </div>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-purple-100/60">
        <p className="text-[10px] text-gray-400 text-center leading-relaxed">
          Growing together, safely.<br />
          <span className="italic text-purple-300">Nkɔso na Ahoɔden</span>
        </p>
      </div>
    </aside>
  );
}
