import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { formatDate, getRelativeDateLabel, getGestationalAge, getAvatarColor, getInitials } from '@/lib/helpers';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import EmptyState from '@/components/shared/EmptyState';
import { Users, AlertTriangle, Calendar, Phone, ChevronRight, Heart } from 'lucide-react';

export default function CHWDashboard() {
  const { motherId } = useApp();
  const mother = useQuery(api.mothers.getMother, motherId ? { id: motherId } : 'skip');
  const chw = useQuery(api.chws.getCHW, mother?.chwId ? { id: mother.chwId } : 'skip');
  const assignedMothers = useQuery(
    api.chws.getAssignedMothers,
    mother?.chwId ? { chwId: mother.chwId } : 'skip'
  );

  if (!motherId) return null;
  if (mother === undefined) return <div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>;

  if (!mother?.chwId) {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#1e1b4b]">CHW Dashboard</h2>
          <p className="text-sm text-gray-500 mt-0.5">Community Health Worker</p>
          <p className="text-xs text-purple-400 italic">Ɔkwankyerɛ</p>
        </div>
        <EmptyState
          icon="👩‍⚕️"
          title="No CHW Assigned"
          description="A Community Health Worker has not been assigned to you yet. Ask your local health facility to link you to a CHW."
        />
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-2">What is a Community Health Worker?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              A Community Health Worker (CHW) is a trained healthcare volunteer who visits mothers in your community.
              They help track your pregnancy, ensure your baby gets vaccinations, and connect you with health facilities when needed.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">CHW Dashboard</h2>
        <p className="text-sm text-gray-500 mt-0.5">Community Health Worker details</p>
        <p className="text-xs text-purple-400 italic">Ɔkwankyerɛ</p>
      </div>

      {/* CHW Profile Card */}
      {chw && (
        <Card className="bg-gradient-to-br from-purple-600 to-purple-800 border-0 text-white">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="size-14 rounded-full bg-white/20 flex items-center justify-center text-white text-xl font-bold">
                {getInitials(chw.name)}
              </div>
              <div>
                <p className="font-bold text-lg">{chw.name}</p>
                <p className="text-white/80 text-sm">{chw.facilityName}</p>
                <p className="text-white/70 text-xs mt-0.5">{chw.community}, {chw.district}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <a href={`tel:${chw.phone}`} className="flex-1">
                <Button variant="outline" className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <Phone className="size-4" />
                  Call CHW
                </Button>
              </a>
              <a href={`sms:${chw.phone}`} className="flex-1">
                <Button variant="outline" className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20">
                  Send SMS
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Assigned Mothers (for CHW view) */}
      {assignedMothers && assignedMothers.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#1e1b4b] text-sm">Assigned Mothers</h3>
            <Badge variant="default" className="text-xs">{assignedMothers.length}</Badge>
          </div>

          {assignedMothers.map(({ mother: m, pregnancy, activeAlerts, upcomingVisit }) => {
            const week = pregnancy ? getGestationalAge(pregnancy.lmpDate) : 0;
            const hasAlert = activeAlerts && activeAlerts.length > 0;
            const emergencyAlert = activeAlerts?.find(a => a.severity === 'emergency');

            return (
              <Card key={m._id} className={`nk-card ${hasAlert ? 'border-2 border-amber-300' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`size-10 rounded-full ${getAvatarColor(m.name)} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                      {getInitials(m.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-[#1e1b4b] text-sm truncate">{m.name}</p>
                        {hasAlert && <AlertTriangle className="size-4 text-amber-500 shrink-0" />}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {pregnancy ? `Week ${week} · ${pregnancy.riskLevel} risk` : 'No active pregnancy'}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {upcomingVisit && (
                        <Badge variant="default" className="text-[10px]">
                          Visit {getRelativeDateLabel(upcomingVisit.scheduledDate)}
                        </Badge>
                      )}
                      <a href={`tel:${m.phone}`}>
                        <Button size="icon" variant="ghost" className="size-8">
                          <Phone className="size-4 text-purple-600" />
                        </Button>
                      </a>
                    </div>
                  </div>

                  {emergencyAlert && (
                    <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded-xl">
                      <p className="text-xs font-bold text-red-600">🚨 Emergency Alert Active</p>
                      <p className="text-[10px] text-red-500 mt-0.5">
                        Reported: {emergencyAlert.symptoms.slice(0, 2).join(', ')}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* CHW Resources */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">CHW Quick References</h3>
          <div className="space-y-2">
            {[
              { emoji: '📋', title: 'ANC Protocol', desc: '8 visits recommended by WHO/GHS' },
              { emoji: '💉', title: 'EPI Schedule', desc: 'Ghana vaccination schedule (birth to 18 months)' },
              { emoji: '📏', title: 'MUAC Thresholds', desc: '<11.5cm severe, 11.5–12.5cm moderate malnutrition' },
              { emoji: '🚨', title: 'Emergency Referral', desc: 'Call 112 for emergency ambulance' },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="flex items-center gap-3 py-2.5 border-b border-purple-50 last:border-0">
                <span className="text-xl">{emoji}</span>
                <div>
                  <p className="text-sm font-semibold text-[#1e1b4b]">{title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
