import React, { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { formatDate, getAgeDisplay, getAgeInMonths, getInitials } from '@/lib/helpers';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import EmptyState from '@/components/shared/EmptyState';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, AlertTriangle, Plus } from 'lucide-react';
import { format } from 'date-fns';

export default function GrowthMonitor() {
  const { motherId } = useApp();
  const [selectedChild, setSelectedChild] = useState(null);
  const [showAddRecord, setShowAddRecord] = useState(false);

  const children = useQuery(api.children.getChildrenForMother, motherId ? { motherId } : 'skip');

  if (!motherId) return null;
  if (children === undefined) return <div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>;

  const activeChild = selectedChild || children?.[0];

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#1e1b4b]">Growth Monitor</h2>
          <p className="text-sm text-gray-500 mt-0.5">Track your child's weight and growth</p>
          <p className="text-xs text-purple-400 italic">Nkɔso Hwɛsoɔ</p>
        </div>
        {activeChild && (
          <Button size="sm" onClick={() => setShowAddRecord(true)}>
            <Plus className="size-4" />
            Log Growth
          </Button>
        )}
      </div>

      {!children || children.length === 0 ? (
        <EmptyState icon="📏" title="No children yet" description="Add a child in the Immunisation section to start tracking growth." />
      ) : (
        <>
          {children.length > 1 && (
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {children.map(child => (
                <button
                  key={child._id}
                  onClick={() => setSelectedChild(child)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-medium shrink-0 transition-all ${
                    activeChild?._id === child._id ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-purple-100 text-gray-600 bg-white'
                  }`}
                >
                  {getInitials(child.name)}
                </button>
              ))}
            </div>
          )}

          {activeChild && (
            <GrowthView child={activeChild} onAddRecord={() => setShowAddRecord(true)} />
          )}
        </>
      )}

      {showAddRecord && activeChild && (
        <AddGrowthDialog child={activeChild} onClose={() => setShowAddRecord(false)} />
      )}
    </div>
  );
}

function GrowthView({ child, onAddRecord }) {
  const growthRecords = useQuery(api.growthRecords.getGrowthForChild, { childId: child._id });
  const latestRecord = useQuery(api.growthRecords.getLatestGrowth, { childId: child._id });

  if (growthRecords === undefined) return <LoadingSpinner size="md" className="py-8" />;

  const ageMonths = getAgeInMonths(child.dateOfBirth);
  const sortedRecords = [...(growthRecords || [])].sort((a, b) => a.ageMonths - b.ageMonths);

  // WHO median line data for age 0-24 months
  const whoMedians = [
    { age: 0, median: 3.3, p3: 2.5, p97: 4.3 },
    { age: 1, median: 4.5, p3: 3.4, p97: 5.7 },
    { age: 2, median: 5.6, p3: 4.3, p97: 7.1 },
    { age: 3, median: 6.4, p3: 5.0, p97: 8.0 },
    { age: 6, median: 7.9, p3: 6.4, p97: 9.8 },
    { age: 9, median: 8.9, p3: 7.1, p97: 10.9 },
    { age: 12, median: 9.6, p3: 7.7, p97: 11.9 },
    { age: 18, median: 10.9, p3: 8.8, p97: 13.5 },
    { age: 24, median: 12.2, p3: 9.7, p97: 15.3 },
  ].filter(d => d.age <= ageMonths + 3);

  // Merge actual and reference data
  const chartData = sortedRecords.map(r => ({
    age: r.ageMonths,
    actual: r.weightKg,
    ...getWHOValues(r.ageMonths, whoMedians),
  }));

  function getWHOValues(age, medians) {
    const closest = medians.filter(m => m.age <= age).sort((a, b) => b.age - a.age)[0];
    return closest ? { median: closest.median, p3: closest.p3, p97: closest.p97 } : {};
  }

  const statusConfig = {
    normal: { label: 'Normal', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', badge: 'success' },
    underweight: { label: 'Underweight', color: 'text-amber-700 bg-amber-50 border-amber-200', badge: 'warning' },
    overweight: { label: 'Overweight', color: 'text-blue-700 bg-blue-50 border-blue-200', badge: 'default' },
  };

  const latestStatus = latestRecord ? (statusConfig[latestRecord.weightStatus] || statusConfig.normal) : null;

  return (
    <div className="space-y-4">
      {/* Child summary */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-purple-100 flex items-center justify-center text-xl">
                {child.gender === 'male' ? '👦' : '👧'}
              </div>
              <div>
                <p className="font-bold text-[#1e1b4b] text-sm">{child.name}</p>
                <p className="text-xs text-gray-500">{getAgeDisplay(child.dateOfBirth)}</p>
              </div>
            </div>
            {latestRecord && (
              <div className="text-right">
                <p className="text-2xl font-bold font-mono text-[#1e1b4b]">{latestRecord.weightKg}kg</p>
                <Badge variant={latestStatus?.badge} className="text-[10px]">{latestStatus?.label}</Badge>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Nutrition alert */}
      {latestRecord?.nutritionAlert && (
        <Card className="border-2 border-amber-300 bg-amber-50">
          <CardContent className="p-4 flex gap-3">
            <AlertTriangle className="size-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-700 text-sm">Nutrition Alert</p>
              <p className="text-amber-600 text-xs mt-1">
                {latestRecord.muacCm && latestRecord.muacCm < 12.5
                  ? `MUAC is ${latestRecord.muacCm}cm — below 12.5cm threshold. Please see a health worker.`
                  : 'Child is underweight. Please visit your Community Health Worker for nutrition support.'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Growth Chart */}
      {chartData.length > 0 ? (
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-4">Weight Growth Chart</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0e8ff" />
                <XAxis dataKey="age" label={{ value: 'Age (months)', position: 'insideBottom', offset: -2, fontSize: 10 }} tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} unit="kg" />
                <Tooltip
                  formatter={(value, name) => [
                    `${value} kg`,
                    name === 'actual' ? 'Child weight' : name === 'median' ? 'WHO median' : name,
                  ]}
                  labelFormatter={v => `Age: ${v} months`}
                />
                {/* WHO zones */}
                <Line type="monotone" dataKey="p97" stroke="#fbbf24" strokeDasharray="4 4" strokeWidth={1} dot={false} name="P97 (upper)" />
                <Line type="monotone" dataKey="median" stroke="#10b981" strokeDasharray="4 4" strokeWidth={1.5} dot={false} name="WHO median" />
                <Line type="monotone" dataKey="p3" stroke="#f87171" strokeDasharray="4 4" strokeWidth={1} dot={false} name="P3 (lower)" />
                {/* Actual weight */}
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                  dot={{ fill: '#7c3aed', r: 5, strokeWidth: 2, stroke: 'white' }}
                  name="Child weight"
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2 justify-center">
              <div className="flex items-center gap-1.5"><div className="w-4 h-1 bg-purple-700 rounded" /><span className="text-[10px] text-gray-500">Child</span></div>
              <div className="flex items-center gap-1.5"><div className="w-4 h-0.5 bg-emerald-500 rounded border-dashed" /><span className="text-[10px] text-gray-500">WHO median</span></div>
              <div className="flex items-center gap-1.5"><div className="w-4 h-0.5 bg-red-400 rounded" /><span className="text-[10px] text-gray-500">P3 (low)</span></div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <EmptyState
          icon="📈"
          title="No growth records yet"
          description="Log your first measurement to start tracking growth."
          action={<Button size="sm" onClick={onAddRecord}><Plus className="size-4" />Log First Measurement</Button>}
        />
      )}

      {/* History */}
      {sortedRecords.length > 0 && (
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Measurement History</h3>
            <div className="space-y-2">
              {[...sortedRecords].reverse().map(record => (
                <div key={record._id} className="flex items-center justify-between py-2 border-b border-purple-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-[#1e1b4b]">{record.weightKg} kg</p>
                    <p className="text-xs text-gray-400">{formatDate(record.date)} · {record.ageMonths}mo</p>
                    {record.heightCm && <p className="text-xs text-gray-400">Height: {record.heightCm}cm</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    {record.muacCm && (
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${record.muacCm < 12.5 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                        MUAC {record.muacCm}cm
                      </span>
                    )}
                    <Badge variant={record.weightStatus === 'normal' ? 'success' : record.weightStatus === 'underweight' ? 'warning' : 'default'} className="text-[10px]">
                      {record.weightStatus}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function AddGrowthDialog({ child, onClose }) {
  const addGrowthRecord = useMutation(api.growthRecords.addGrowthRecord);
  const ageMonths = getAgeInMonths(child.dateOfBirth);
  const [form, setForm] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    weightKg: '',
    heightCm: '',
    headCircumferenceCm: '',
    muacCm: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.weightKg) return;
    setLoading(true);
    try {
      await addGrowthRecord({
        childId: child._id,
        date: form.date,
        ageMonths,
        weightKg: parseFloat(form.weightKg),
        heightCm: form.heightCm ? parseFloat(form.heightCm) : undefined,
        headCircumferenceCm: form.headCircumferenceCm ? parseFloat(form.headCircumferenceCm) : undefined,
        muacCm: form.muacCm ? parseFloat(form.muacCm) : undefined,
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
        <DialogHeader><DialogTitle>Log Growth Measurement</DialogTitle></DialogHeader>
        <div className="p-3 bg-purple-50 rounded-xl mb-3">
          <p className="font-bold text-purple-700 text-sm">{child.name} · {ageMonths} months</p>
        </div>
        <div className="space-y-3">
          <div>
            <Label>Date *</Label>
            <Input type="date" className="mt-1" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Weight (kg) *</Label>
              <Input type="number" step="0.1" className="mt-1" placeholder="e.g. 7.5" value={form.weightKg} onChange={e => setForm(f => ({ ...f, weightKg: e.target.value }))} />
            </div>
            <div>
              <Label>Height (cm)</Label>
              <Input type="number" step="0.1" className="mt-1" placeholder="e.g. 68" value={form.heightCm} onChange={e => setForm(f => ({ ...f, heightCm: e.target.value }))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Head Circ. (cm)</Label>
              <Input type="number" step="0.1" className="mt-1" placeholder="e.g. 43" value={form.headCircumferenceCm} onChange={e => setForm(f => ({ ...f, headCircumferenceCm: e.target.value }))} />
            </div>
            <div>
              <Label>MUAC (cm)</Label>
              <Input type="number" step="0.1" className="mt-1" placeholder="e.g. 13.5" value={form.muacCm} onChange={e => setForm(f => ({ ...f, muacCm: e.target.value }))} />
            </div>
          </div>
          <p className="text-[10px] text-gray-400">MUAC = Mid-upper arm circumference. Alert if &lt;12.5cm</p>
          <Button onClick={handleSubmit} disabled={loading || !form.weightKg} className="w-full">
            {loading ? 'Saving...' : 'Save Measurement'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
