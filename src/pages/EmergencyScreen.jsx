import React from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, AlertTriangle, Heart } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '@/lib/constants';

export default function EmergencyScreen() {
  const { motherId } = useApp();
  const mother = useQuery(api.mothers.getMother, motherId ? { id: motherId } : 'skip');

  return (
    <div className="space-y-5">
      {/* Header - always high contrast */}
      <div className="bg-red-600 -mx-4 lg:-mx-6 -mt-4 lg:-mt-6 px-4 lg:px-6 pt-4 pb-5">
        <div className="flex items-center gap-3">
          <AlertTriangle className="size-6 text-white" />
          <div>
            <h2 className="text-xl font-bold text-white">Emergency</h2>
            <p className="text-red-200 text-xs">Nkrante · Quick access to emergency services</p>
          </div>
        </div>
      </div>

      {/* Emergency Call */}
      <a href="tel:112" className="block">
        <div className="bg-red-600 text-white rounded-2xl p-5 text-center pulse-danger">
          <Phone className="size-10 mx-auto mb-3 animate-bounce" />
          <p className="text-3xl font-bold">112</p>
          <p className="font-bold text-lg mt-1">Ghana Ambulance Service</p>
          <p className="text-red-200 text-sm mt-1">Tap to call now · Free from any phone</p>
        </div>
      </a>

      {/* Emergency Signs */}
      <Card className="border-2 border-red-300 bg-red-50">
        <CardContent className="p-4">
          <h3 className="font-bold text-red-700 text-sm mb-3">Call 112 IMMEDIATELY if you have:</h3>
          <ul className="space-y-2">
            {[
              { sign: "Heavy vaginal bleeding", twi: "Mogya a eba soro paa" },
              { sign: "Baby not moving for 12+ hours", twi: "Ba ntwumii wɔ 12+ dɔn" },
              { sign: "Fits or convulsions", twi: "Ahohoro anaa awireɛsɛm" },
              { sign: "Loss of consciousness", twi: "Wura akokom" },
              { sign: "Severe headache + face swelling", twi: "Ti yareɛ den + anim hyiw" },
              { sign: "Difficulty breathing", twi: "Home hyɛ den" },
            ].map(({ sign, twi }) => (
              <li key={sign} className="flex items-start gap-2">
                <span className="text-red-500 font-bold mt-0.5 shrink-0">!</span>
                <div>
                  <p className="text-sm font-semibold text-red-700">{sign}</p>
                  <p className="text-xs text-red-500 italic">{twi}</p>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Emergency contacts grid */}
      <div className="grid grid-cols-1 gap-3">
        {[
          { label: 'Ghana Police Service', number: '191', color: 'bg-blue-600', desc: 'Police emergency' },
          { label: 'Ghana National Fire Service', number: '192', color: 'bg-orange-500', desc: 'Fire emergency' },
          { label: 'GHS Health Hotline', number: '0800111011', display: '0800-111-011', color: 'bg-emerald-600', desc: 'Free health helpline' },
          { label: 'NHIS Customer Service', number: '0302681022', display: '0302-681-022', color: 'bg-purple-600', desc: 'Insurance queries' },
        ].map(({ label, number, display, color, desc }) => (
          <a key={number} href={`tel:${number}`}>
            <Card className={`${color} border-0 text-white`}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm">{label}</p>
                  <p className="text-white/70 text-xs">{desc}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl font-mono">{display || number}</p>
                  <div className="mt-1 flex items-center justify-end gap-1">
                    <Phone className="size-3.5" />
                    <span className="text-xs text-white/80">Tap to call</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>

      {/* Personal Emergency Contact */}
      {mother?.emergencyContact && (
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Your Emergency Contact</h3>
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-lg">
                {mother.emergencyContact.name[0]}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-[#1e1b4b] text-sm">{mother.emergencyContact.name}</p>
                <p className="text-xs text-gray-500">{mother.emergencyContact.relationship}</p>
                <p className="text-sm font-mono font-bold text-purple-700 mt-0.5">{mother.emergencyContact.phone}</p>
              </div>
              <a href={`tel:${mother.emergencyContact.phone}`}>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Phone className="size-4" />
                  Call
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Nearest health facility */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-2">Find Nearest Health Facility</h3>
          <p className="text-xs text-gray-500 mb-3">
            Go to your nearest government hospital, polyclinic, or health centre for maternity emergencies.
            Ask at any CHPS compound if you're unsure.
          </p>
          <a href="https://maps.google.com/?q=hospital+near+me" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="w-full">
              <MapPin className="size-4" />
              Find on Google Maps
            </Button>
          </a>
        </CardContent>
      </Card>

      {/* First Aid Tips */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">While Waiting for Help</h3>
          <div className="space-y-2">
            {[
              "Stay calm and keep the mother calm",
              "Don't give any food or drink if possible surgery needed",
              "Keep the mother lying on her left side",
              "If bleeding: apply clean cloth pressure, don't remove",
              "Call CHW or family member to accompany to hospital",
              "Bring NHIS card and any medications",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="size-5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-gray-600">{tip}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
