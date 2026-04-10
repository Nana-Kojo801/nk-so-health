import React, { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { formatDate, getRelativeDateLabel, getGestationalAge } from '@/lib/helpers';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import EmptyState from '@/components/shared/EmptyState';
import {
  Calendar, CheckCircle2, Clock, AlertCircle,
  ChevronDown, ChevronUp, Activity, Weight, Thermometer
} from 'lucide-react';
import { format } from 'date-fns';

const STATUS_CONFIG = {
  completed: { color: 'text-emerald-600 bg-emerald-50 border-emerald-200', badge: 'success', icon: CheckCircle2, iconColor: 'text-emerald-600' },
  scheduled: { color: 'text-purple-600 bg-purple-50 border-purple-200', badge: 'default', icon: Clock, iconColor: 'text-purple-600' },
  missed: { color: 'text-red-600 bg-red-50 border-red-200', badge: 'destructive', icon: AlertCircle, iconColor: 'text-red-600' },
};

export default function AntenatalVisits() {
  const { motherId } = useApp();
  const [expandedVisit, setExpandedVisit] = useState(null);
  const [recordingVisit, setRecordingVisit] = useState(null);

  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');
  const visits = useQuery(
    api.visits.getVisitsForPregnancy,
    pregnancy?._id ? { pregnancyId: pregnancy._id } : 'skip'
  );

  if (!motherId) return null;
  if (!pregnancy || visits === undefined) return <div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>;

  if (!visits || visits.length === 0) {
    return <EmptyState icon="📅" title="No visits scheduled" description="Your antenatal visit schedule will appear here once set up." />;
  }

  const sortedVisits = [...visits].sort((a, b) => a.visitNumber - b.visitNumber);
  const completed = sortedVisits.filter(v => v.status === 'completed').length;
  const missed = sortedVisits.filter(v => v.status === 'missed').length;
  const progress = (completed / 8) * 100;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">ANC Visits</h2>
        <p className="text-sm text-gray-500 mt-0.5">Antenatal Care Schedule — 8 visits recommended</p>
        <p className="text-xs text-purple-400 italic">Klinika Nhyiamu</p>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-br from-purple-600 to-pink-600 border-0 text-white">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white/80 text-xs font-medium">ANC Progress</p>
              <p className="text-2xl font-bold">{completed}/8</p>
              <p className="text-white/80 text-xs mt-0.5">visits completed</p>
            </div>
            <div className="text-right">
              {missed > 0 && (
                <div className="bg-red-500/30 rounded-xl px-3 py-2">
                  <p className="text-white text-xs">{missed} missed</p>
                </div>
              )}
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-white/80">
              <span>{completed} completed</span>
              <span>{8 - completed - missed} remaining</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visits List */}
      <div className="space-y-3">
        {sortedVisits.map(visit => {
          const config = STATUS_CONFIG[visit.status] || STATUS_CONFIG.scheduled;
          const StatusIcon = config.icon;
          const isExpanded = expandedVisit === visit._id;

          return (
            <Card key={visit._id} className={`nk-card border ${visit.status === 'missed' ? 'border-red-200' : 'border-purple-100/60'}`}>
              <CardContent className="p-4">
                <button
                  className="w-full flex items-start gap-3 text-left"
                  onClick={() => setExpandedVisit(isExpanded ? null : visit._id)}
                >
                  {/* Visit number circle */}
                  <div className={`size-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 border ${config.color}`}>
                    {visit.visitNumber}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-[#1e1b4b] text-sm">Visit {visit.visitNumber}</p>
                      <Badge variant={config.badge} className="text-[10px]">
                        {visit.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Week {visit.gestationalWeek} · {visit.status === 'completed' && visit.actualDate
                        ? `Done on ${formatDate(visit.actualDate)}`
                        : `Scheduled: ${formatDate(visit.scheduledDate)}`
                      }
                    </p>
                    {visit.status === 'scheduled' && (
                      <p className="text-xs font-medium text-purple-600 mt-0.5">
                        {getRelativeDateLabel(visit.scheduledDate)}
                      </p>
                    )}
                  </div>

                  {isExpanded ? <ChevronUp className="size-4 text-gray-400 shrink-0 mt-1" /> : <ChevronDown className="size-4 text-gray-400 shrink-0 mt-1" />}
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-purple-50 space-y-3">
                    {visit.status === 'completed' ? (
                      <VitalSignsDisplay visit={visit} />
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => setRecordingVisit(visit)}
                        >
                          Record Visit
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          Mark Missed
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Record Visit Dialog */}
      {recordingVisit && (
        <RecordVisitDialog
          visit={recordingVisit}
          onClose={() => setRecordingVisit(null)}
        />
      )}
    </div>
  );
}

function VitalSignsDisplay({ visit }) {
  const vitals = [
    { icon: Weight, label: 'Weight', value: visit.weight ? `${visit.weight} kg` : null },
    { icon: Activity, label: 'Blood Pressure', value: visit.bloodPressureSys ? `${visit.bloodPressureSys}/${visit.bloodPressureDia} mmHg` : null },
    { icon: Thermometer, label: 'Fetal HR', value: visit.fetalHeartRate ? `${visit.fetalHeartRate} bpm` : null },
    { icon: Activity, label: 'Haemoglobin', value: visit.haemoglobin ? `${visit.haemoglobin} g/dL` : null },
  ];

  const hasVitals = vitals.some(v => v.value);

  return (
    <div>
      {hasVitals ? (
        <div className="grid grid-cols-2 gap-2">
          {vitals.filter(v => v.value).map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-purple-50 rounded-xl p-3">
              <p className="text-[10px] text-purple-500 font-medium mb-0.5">{label}</p>
              <p className="text-sm font-bold text-[#1e1b4b]">{value}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-gray-400">No vitals recorded for this visit.</p>
      )}
      {visit.notes && (
        <div className="bg-gray-50 rounded-xl p-3 mt-2">
          <p className="text-xs font-medium text-gray-600 mb-0.5">Notes</p>
          <p className="text-xs text-gray-500">{visit.notes}</p>
        </div>
      )}
    </div>
  );
}

function RecordVisitDialog({ visit, onClose }) {
  const recordVisit = useMutation(api.visits.recordVisit);
  const [form, setForm] = useState({
    actualDate: format(new Date(), 'yyyy-MM-dd'),
    weight: '',
    bloodPressureSys: '',
    bloodPressureDia: '',
    fetalHeartRate: '',
    haemoglobin: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await recordVisit({
        id: visit._id,
        actualDate: form.actualDate,
        weight: form.weight ? parseFloat(form.weight) : undefined,
        bloodPressureSys: form.bloodPressureSys ? parseInt(form.bloodPressureSys) : undefined,
        bloodPressureDia: form.bloodPressureDia ? parseInt(form.bloodPressureDia) : undefined,
        fetalHeartRate: form.fetalHeartRate ? parseInt(form.fetalHeartRate) : undefined,
        haemoglobin: form.haemoglobin ? parseFloat(form.haemoglobin) : undefined,
        medications: [],
        notes: form.notes || undefined,
      });
      onClose();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record Visit {visit.visitNumber}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label>Date of Visit</Label>
            <Input type="date" className="mt-1" value={form.actualDate} onChange={e => setForm(f => ({ ...f, actualDate: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Weight (kg)</Label>
              <Input type="number" className="mt-1" placeholder="e.g. 68" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} />
            </div>
            <div>
              <Label>Haemoglobin (g/dL)</Label>
              <Input type="number" className="mt-1" placeholder="e.g. 11.5" value={form.haemoglobin} onChange={e => setForm(f => ({ ...f, haemoglobin: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Systolic BP</Label>
              <Input type="number" className="mt-1" placeholder="e.g. 120" value={form.bloodPressureSys} onChange={e => setForm(f => ({ ...f, bloodPressureSys: e.target.value }))} />
            </div>
            <div>
              <Label>Diastolic BP</Label>
              <Input type="number" className="mt-1" placeholder="e.g. 80" value={form.bloodPressureDia} onChange={e => setForm(f => ({ ...f, bloodPressureDia: e.target.value }))} />
            </div>
          </div>
          <div>
            <Label>Fetal Heart Rate (bpm)</Label>
            <Input type="number" className="mt-1" placeholder="e.g. 145" value={form.fetalHeartRate} onChange={e => setForm(f => ({ ...f, fetalHeartRate: e.target.value }))} />
          </div>
          <div>
            <Label>Notes</Label>
            <textarea
              className="mt-1 w-full rounded-xl border border-purple-200 bg-white px-3 py-2 text-sm text-[#1e1b4b] resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
              rows={3}
              placeholder="Any additional notes..."
              value={form.notes}
              onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            />
          </div>
          <Button onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? 'Saving...' : 'Save Visit Record'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
