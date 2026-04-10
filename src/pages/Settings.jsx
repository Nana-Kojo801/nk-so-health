import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import NkɔsoLogo from '@/components/shared/NkɔsoLogo';
import { Globe, Bell, Shield, Info, LogOut, ChevronRight } from 'lucide-react';

export default function Settings() {
  const { language, toggleLanguage, resetApp, motherId } = useApp();

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the app? This will log you out.')) {
      resetApp();
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">Settings</h2>
        <p className="text-xs text-purple-400 italic">Nhyehyɛe</p>
      </div>

      {/* Language */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3 flex items-center gap-2">
            <Globe className="size-4 text-purple-600" />
            Language
          </h3>
          <div className="flex gap-3">
            {[{ v: 'english', l: 'English', e: '🇬🇧' }, { v: 'twi', l: 'Twi (Akan)', e: '🇬🇭' }].map(({ v, l, e }) => (
              <button
                key={v}
                onClick={() => language !== v && toggleLanguage()}
                className={`flex-1 flex items-center gap-2 py-3 px-3 rounded-xl border-2 transition-all ${
                  language === v ? 'border-purple-600 bg-purple-50' : 'border-purple-100'
                }`}
              >
                <span className="text-xl">{e}</span>
                <span className={`text-sm font-medium ${language === v ? 'text-purple-700' : 'text-gray-600'}`}>{l}</span>
                {language === v && <Badge variant="default" className="ml-auto text-[10px]">Active</Badge>}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3 flex items-center gap-2">
            <Bell className="size-4 text-purple-600" />
            Notifications
          </h3>
          <div className="space-y-3">
            {[
              { label: 'ANC Visit Reminders', desc: 'Remind me 3 days before each visit', enabled: true },
              { label: 'Vaccine Due Alerts', desc: 'When child vaccines are due', enabled: true },
              { label: 'Danger Sign Alerts', desc: 'Emergency alerts from logged symptoms', enabled: true },
              { label: 'Weekly Health Tips', desc: 'Get a weekly tip for your pregnancy stage', enabled: false },
            ].map(({ label, desc, enabled }) => (
              <div key={label} className="flex items-center justify-between py-2 border-b border-purple-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-[#1e1b4b]">{label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                </div>
                <div className={`relative w-11 h-6 rounded-full cursor-pointer transition-colors ${enabled ? 'bg-purple-600' : 'bg-gray-200'}`}>
                  <div className={`absolute top-1 size-4 rounded-full bg-white shadow transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3 flex items-center gap-2">
            <Shield className="size-4 text-purple-600" />
            Privacy & Data
          </h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Your health data is encrypted and stored securely.</p>
            <p>• Data is only shared with your assigned CHW.</p>
            <p>• You can request data deletion at any time.</p>
            <p>• NkɔsoHealth complies with Ghana data protection regulations.</p>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="nk-card">
        <CardContent className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <NkɔsoLogo size={40} />
            <div>
              <p className="font-bold text-[#1e1b4b]">
                <span className="text-purple-700">Nkɔso</span>
                <span className="text-pink-600">Health</span>
              </p>
              <p className="text-xs text-gray-500">Version 1.0.0</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 italic mb-3">"Growing together, safely." · Nkɔso na Ahoɔden</p>
          <p className="text-xs text-gray-500 leading-relaxed">
            NkɔsoHealth is a maternal and child health companion for pregnant women and new mothers in Ghana.
            Built to support the Ghana Health Service's maternal health programme.
          </p>
          <div className="mt-4 pt-4 border-t border-purple-100">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Info className="size-3.5" />
              <span>For emergencies, always call 112 first.</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Danger zone */}
      <Card className="border-red-200">
        <CardContent className="p-4">
          <h3 className="font-bold text-red-600 text-sm mb-3 flex items-center gap-2">
            <LogOut className="size-4" />
            Account Actions
          </h3>
          <Button
            variant="outline"
            className="w-full border-red-200 text-red-600 hover:bg-red-50"
            onClick={handleReset}
          >
            Reset App & Sign Out
          </Button>
          <p className="text-xs text-gray-400 text-center mt-2">This will clear your local session. Your data remains in the cloud.</p>
        </CardContent>
      </Card>
    </div>
  );
}
