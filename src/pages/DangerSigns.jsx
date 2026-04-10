import React, { useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { DANGER_SIGNS } from '@/lib/constants';
import { assessDangerSeverity, getRecommendedAction, generateAlertMessage } from '@/lib/dangerLogic';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { AlertTriangle, Phone, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '@/lib/constants';
import { formatDate } from '@/lib/helpers';

export default function DangerSigns() {
  const { motherId } = useApp();
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');
  const mother = useQuery(api.mothers.getMother, motherId ? { id: motherId } : 'skip');
  const activeAlerts = useQuery(api.safetyAlerts.getActiveAlerts, motherId ? { motherId } : 'skip');
  const createAlert = useMutation(api.safetyAlerts.createAlert);
  const resolveAlert = useMutation(api.safetyAlerts.resolveAlert);

  const severity = assessDangerSeverity(selectedSymptoms);
  const action = getRecommendedAction(severity);

  const toggleSymptom = (id) => {
    setSelectedSymptoms(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleCheck = () => {
    if (selectedSymptoms.length === 0) return;
    setShowResult(true);
  };

  const handleSubmitAlert = async () => {
    if (!motherId || !pregnancy?._id) return;
    setSubmitting(true);
    try {
      await createAlert({
        motherId,
        pregnancyId: pregnancy._id,
        symptoms: selectedSymptoms,
        notifiedCHW: false,
        notifiedFamily: false,
      });
      setSubmitted(true);
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResolve = async (alertId) => {
    await resolveAlert({ id: alertId, actionTaken: 'Resolved by user' });
  };

  if (!motherId) return null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">Danger Signs</h2>
        <p className="text-sm text-gray-500 mt-0.5">Check your symptoms and get immediate guidance</p>
        <p className="text-xs text-purple-400 italic">Ɔhaw Nsɛm</p>
      </div>

      {/* Active Alerts */}
      {activeAlerts && activeAlerts.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold text-red-700 text-sm flex items-center gap-2">
            <AlertTriangle className="size-4" />
            Active Alerts
          </h3>
          {activeAlerts.map(alert => {
            const alertAction = getRecommendedAction(alert.severity);
            return (
              <Card key={alert._id} className="border-2 border-red-200 bg-red-50">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{alertAction.icon}</span>
                      <div>
                        <p className="font-bold text-red-700 text-sm">{alertAction.title}</p>
                        <p className="text-xs text-red-500 mt-0.5">{new Date(alert.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                    <button onClick={() => handleResolve(alert._id)} className="text-red-400 hover:text-red-600">
                      <X className="size-4" />
                    </button>
                  </div>
                  <p className="text-sm text-red-600">{alertAction.message}</p>
                  {alert.severity === 'emergency' && (
                    <a href={`tel:${EMERGENCY_CONTACTS.ambulance}`} className="mt-3 block">
                      <Button variant="destructive" className="w-full pulse-danger">
                        <Phone className="size-4" />
                        Call 112 — Emergency Ambulance
                      </Button>
                    </a>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Symptom Checker */}
      {!showResult ? (
        <div className="space-y-4">
          <Card className="nk-card">
            <CardContent className="p-4">
              <h3 className="font-bold text-[#1e1b4b] text-sm mb-1">How are you feeling today?</h3>
              <p className="text-xs text-gray-500">Select any symptoms you are experiencing right now.</p>
            </CardContent>
          </Card>

          {/* Emergency signs */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="size-2 rounded-full bg-red-500" />
              <p className="text-xs font-bold text-red-600">Emergency Signs — Act Immediately</p>
            </div>
            <div className="space-y-2">
              {DANGER_SIGNS.filter(s => s.severity === 'emergency').map(sign => (
                <SymptomCard
                  key={sign.id}
                  sign={sign}
                  selected={selectedSymptoms.includes(sign.id)}
                  onToggle={() => toggleSymptom(sign.id)}
                />
              ))}
            </div>
          </div>

          {/* Urgent signs */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="size-2 rounded-full bg-amber-500" />
              <p className="text-xs font-bold text-amber-600">Urgent Signs — See doctor today</p>
            </div>
            <div className="space-y-2">
              {DANGER_SIGNS.filter(s => s.severity === 'urgent').map(sign => (
                <SymptomCard
                  key={sign.id}
                  sign={sign}
                  selected={selectedSymptoms.includes(sign.id)}
                  onToggle={() => toggleSymptom(sign.id)}
                />
              ))}
            </div>
          </div>

          {/* Monitor signs */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="size-2 rounded-full bg-blue-500" />
              <p className="text-xs font-bold text-blue-600">Monitor Signs — Watch carefully</p>
            </div>
            <div className="space-y-2">
              {DANGER_SIGNS.filter(s => s.severity === 'monitor').map(sign => (
                <SymptomCard
                  key={sign.id}
                  sign={sign}
                  selected={selectedSymptoms.includes(sign.id)}
                  onToggle={() => toggleSymptom(sign.id)}
                />
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Button
              onClick={handleCheck}
              disabled={selectedSymptoms.length === 0}
              className={`w-full h-12 text-base font-semibold ${
                selectedSymptoms.length > 0 ? 'bg-gradient-to-r from-purple-700 to-pink-600 border-0' : ''
              }`}
            >
              {selectedSymptoms.length === 0 ? 'Select symptoms above' : `Check ${selectedSymptoms.length} symptom${selectedSymptoms.length > 1 ? 's' : ''}`}
            </Button>

            {selectedSymptoms.length === 0 && (
              <div className="mt-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center">
                <CheckCircle2 className="size-6 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-emerald-700">No symptoms — Good news!</p>
                <p className="text-xs text-emerald-600 mt-1">You have no symptoms selected. Stay healthy and attend your ANC visits.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <ResultScreen
          symptoms={selectedSymptoms}
          severity={severity}
          action={action}
          submitted={submitted}
          submitting={submitting}
          onSubmit={handleSubmitAlert}
          onReset={() => { setShowResult(false); setSelectedSymptoms([]); setSubmitted(false); }}
          mother={mother}
        />
      )}

      {/* Emergency Contacts */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Emergency Contacts</h3>
          <div className="space-y-2">
            {[
              { label: 'Ghana Ambulance Service', number: '112', color: 'text-red-600 bg-red-50' },
              { label: 'Police Emergency', number: '191', color: 'text-blue-600 bg-blue-50' },
              { label: 'GHS Health Hotline', number: '0800-111-011', color: 'text-emerald-600 bg-emerald-50' },
            ].map(({ label, number, color }) => (
              <a key={number} href={`tel:${number.replace(/-/g, '')}`}>
                <div className={`flex items-center justify-between p-3 rounded-xl ${color}`}>
                  <div>
                    <p className="text-xs font-medium">{label}</p>
                    <p className="font-bold text-base font-mono">{number}</p>
                  </div>
                  <Phone className="size-5" />
                </div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SymptomCard({ sign, selected, onToggle }) {
  const severityBorder = {
    emergency: selected ? 'border-red-400 bg-red-50' : 'border-red-100 bg-white hover:border-red-300',
    urgent: selected ? 'border-amber-400 bg-amber-50' : 'border-amber-100 bg-white hover:border-amber-300',
    monitor: selected ? 'border-blue-400 bg-blue-50' : 'border-blue-100 bg-white hover:border-blue-300',
  };

  return (
    <button
      onClick={onToggle}
      className={`w-full flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all ${severityBorder[sign.severity]}`}
    >
      <span className="text-xl shrink-0">{sign.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[#1e1b4b]">{sign.label}</p>
        <p className="text-xs text-purple-400 italic mt-0.5">{sign.labelTwi}</p>
        <p className="text-xs text-gray-500 mt-1">{sign.description}</p>
      </div>
      <div className={`size-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${
        selected ? 'bg-purple-600 border-purple-600' : 'border-gray-300'
      }`}>
        {selected && <CheckCircle2 className="size-3.5 text-white" />}
      </div>
    </button>
  );
}

function ResultScreen({ symptoms, severity, action, submitted, submitting, onSubmit, onReset, mother }) {
  const bgColor = severity === 'emergency' ? 'bg-red-600' : severity === 'urgent' ? 'bg-amber-500' : 'bg-blue-600';

  return (
    <div className="space-y-4 fade-in">
      {/* Result banner */}
      <Card className={`border-0 overflow-hidden ${severity === 'emergency' ? 'pulse-danger' : ''}`}>
        <div className={`${bgColor} p-5 text-white`}>
          <div className="text-4xl mb-2">{action.icon}</div>
          <h3 className="text-xl font-bold mb-1">{action.title}</h3>
          <p className="text-sm font-bold italic opacity-90">{action.titleTwi}</p>
          <p className="text-white/90 text-sm mt-2 leading-relaxed">{action.message}</p>
        </div>
      </Card>

      {/* Actions */}
      <div className="space-y-2">
        {severity === 'emergency' && (
          <a href="tel:112">
            <Button variant="destructive" className="w-full h-12 text-base font-bold pulse-danger">
              <Phone className="size-5" />
              Call 112 — Emergency Ambulance
            </Button>
          </a>
        )}

        {!submitted ? (
          <Button
            onClick={onSubmit}
            disabled={submitting}
            variant={severity === 'emergency' ? 'outline' : 'default'}
            className="w-full"
          >
            {submitting ? 'Logging alert...' : 'Log this alert & notify CHW'}
          </Button>
        ) : (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
            <CheckCircle2 className="size-5 text-emerald-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-emerald-700">Alert logged successfully</p>
          </div>
        )}

        <Button variant="ghost" onClick={onReset} className="w-full text-gray-500">
          Check different symptoms
        </Button>
      </div>
    </div>
  );
}
