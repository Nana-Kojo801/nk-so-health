import React, { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { formatDate, getRelativeDateLabel, getAgeDisplay, getInitials } from '@/lib/helpers';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import EmptyState from '@/components/shared/EmptyState';
import { CheckCircle2, Clock, AlertCircle, Plus, Syringe, ChevronDown, ChevronUp } from 'lucide-react';
import { format } from 'date-fns';
import { GHS_VACCINE_SCHEDULE } from '@/lib/constants';

const STATUS_COLORS = {
  completed: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  due: 'bg-amber-50 border-amber-300 text-amber-700',
  missed: 'bg-red-50 border-red-200 text-red-700',
  upcoming: 'bg-purple-50 border-purple-200 text-purple-700',
};

const STATUS_BADGE = {
  completed: 'success',
  due: 'warning',
  missed: 'destructive',
  upcoming: 'default',
};

export default function Immunisation() {
  const { motherId } = useApp();
  const [selectedChild, setSelectedChild] = useState(null);
  const [showAddChild, setShowAddChild] = useState(false);

  const children = useQuery(api.children.getChildrenForMother, motherId ? { motherId } : 'skip');

  if (!motherId) return null;
  if (children === undefined) return <div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>;

  const activeChild = selectedChild || children?.[0];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#1e1b4b]">Immunisation</h2>
          <p className="text-sm text-gray-500 mt-0.5">Ghana EPI Schedule — Child vaccination tracker</p>
          <p className="text-xs text-purple-400 italic">Tumi Aduro</p>
        </div>
        <Button size="sm" onClick={() => setShowAddChild(true)}>
          <Plus className="size-4" />
          Add Child
        </Button>
      </div>

      {children && children.length === 0 ? (
        <EmptyState
          icon="👶"
          title="No children added yet"
          description="Add your child to track their immunisation schedule."
          action={
            <Button onClick={() => setShowAddChild(true)}>
              <Plus className="size-4" />
              Add Child
            </Button>
          }
        />
      ) : (
        <>
          {/* Child selector */}
          {children && children.length > 1 && (
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {children.map(child => (
                <button
                  key={child._id}
                  onClick={() => setSelectedChild(child)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-medium shrink-0 transition-all ${
                    activeChild?._id === child._id
                      ? 'border-purple-600 bg-purple-50 text-purple-700'
                      : 'border-purple-100 text-gray-600 bg-white'
                  }`}
                >
                  <div className="size-6 rounded-full bg-purple-600 text-white text-xs flex items-center justify-center font-bold">
                    {getInitials(child.name)}
                  </div>
                  {child.name.split(' ')[0]}
                </button>
              ))}
            </div>
          )}

          {/* Child profile + vaccines */}
          {activeChild && <ChildVaccineView childId={activeChild._id} child={activeChild} />}
        </>
      )}

      {/* EPI Schedule Reference */}
      <Card className="nk-card">
        <CardContent className="p-4">
          <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Ghana EPI Schedule</h3>
          <div className="space-y-2">
            {GHS_VACCINE_SCHEDULE.map(group => (
              <div key={group.age} className="flex items-start gap-3 py-2 border-b border-purple-50 last:border-0">
                <div className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-lg shrink-0 min-w-[70px] text-center">
                  {group.age}
                </div>
                <div>
                  {group.vaccines.map(v => (
                    <span key={v.code} className="inline-block text-xs bg-white border border-purple-200 rounded-full px-2 py-0.5 mr-1 mb-1">
                      {v.code}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {showAddChild && (
        <AddChildDialog motherId={motherId} onClose={() => setShowAddChild(false)} />
      )}
    </div>
  );
}

function ChildVaccineView({ childId, child }) {
  const vaccinations = useQuery(api.vaccinations.getVaccinationsForChild, { childId });
  const [expandedGroup, setExpandedGroup] = useState(null);
  const [recordingVaccine, setRecordingVaccine] = useState(null);

  if (vaccinations === undefined) return <LoadingSpinner size="md" className="py-8" />;

  const ageDisplay = getAgeDisplay(child.dateOfBirth);
  const completed = vaccinations?.filter(v => v.status === 'completed').length || 0;
  const due = vaccinations?.filter(v => v.status === 'due').length || 0;
  const missed = vaccinations?.filter(v => v.status === 'missed').length || 0;
  const total = vaccinations?.length || 0;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Group vaccinations by scheduledAge
  const grouped = {};
  vaccinations?.forEach(v => {
    if (!grouped[v.scheduledAge]) grouped[v.scheduledAge] = [];
    grouped[v.scheduledAge].push(v);
  });

  return (
    <div className="space-y-4">
      {/* Child card */}
      <Card className="bg-gradient-to-br from-pink-500 to-purple-600 border-0 text-white">
        <CardContent className="p-5">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-full bg-white/20 flex items-center justify-center text-white text-xl font-bold">
              {child.gender === 'male' ? '👦' : '👧'}
            </div>
            <div className="flex-1">
              <p className="font-bold text-lg">{child.name}</p>
              <p className="text-white/80 text-sm">{ageDisplay} · {child.gender}</p>
              {child.birthWeight && <p className="text-white/70 text-xs mt-0.5">Birth weight: {child.birthWeight}kg</p>}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: 'Done', value: completed, color: 'bg-white/20' },
              { label: 'Due', value: due, color: 'bg-amber-400/30' },
              { label: 'Missed', value: missed, color: 'bg-red-400/30' },
            ].map(({ label, value, color }) => (
              <div key={label} className={`${color} rounded-xl p-2 text-center`}>
                <p className="text-xl font-bold">{value}</p>
                <p className="text-white/80 text-[10px]">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-3">
            <div className="flex justify-between text-xs text-white/70 mb-1">
              <span>Immunisation progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white rounded-full transition-all duration-700" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Due alert */}
      {due > 0 && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex items-center gap-3">
          <AlertCircle className="size-5 text-amber-600 shrink-0" />
          <div>
            <p className="font-bold text-amber-700 text-sm">{due} vaccine{due > 1 ? 's' : ''} due now!</p>
            <p className="text-amber-600 text-xs mt-0.5">Visit your nearest health facility to get these vaccines.</p>
          </div>
        </div>
      )}

      {/* Grouped vaccines */}
      {Object.entries(grouped).map(([age, vaccines]) => {
        const groupDone = vaccines.every(v => v.status === 'completed');
        const groupHasDue = vaccines.some(v => v.status === 'due');
        const groupHasMissed = vaccines.some(v => v.status === 'missed');
        const isExpanded = expandedGroup === age;

        return (
          <Card key={age} className={`nk-card ${groupHasMissed ? 'border-red-200' : groupHasDue ? 'border-amber-200' : ''}`}>
            <CardContent className="p-4">
              <button
                className="w-full flex items-center justify-between"
                onClick={() => setExpandedGroup(isExpanded ? null : age)}
              >
                <div className="flex items-center gap-3">
                  <div className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                    groupDone ? 'bg-emerald-100 text-emerald-700' :
                    groupHasDue ? 'bg-amber-100 text-amber-700' :
                    groupHasMissed ? 'bg-red-100 text-red-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {age}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1e1b4b]">{vaccines.length} vaccine{vaccines.length > 1 ? 's' : ''}</p>
                    <p className="text-xs text-gray-400">{vaccines.filter(v => v.status === 'completed').length}/{vaccines.length} completed</p>
                  </div>
                </div>
                {isExpanded ? <ChevronUp className="size-4 text-gray-400" /> : <ChevronDown className="size-4 text-gray-400" />}
              </button>

              {isExpanded && (
                <div className="mt-3 space-y-2">
                  {vaccines.map(v => (
                    <div key={v._id} className={`flex items-center justify-between p-3 rounded-xl border ${STATUS_COLORS[v.status] || 'bg-purple-50 border-purple-200'}`}>
                      <div className="flex items-center gap-2">
                        <Syringe className="size-4 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold">{v.vaccineName}</p>
                          <p className="text-xs opacity-70">
                            {v.status === 'completed'
                              ? `Given ${formatDate(v.administeredDate)}`
                              : `Due: ${formatDate(v.scheduledDate)}`
                            }
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={STATUS_BADGE[v.status] || 'default'} className="text-[10px]">
                          {v.status}
                        </Badge>
                        {v.status !== 'completed' && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-7 px-2"
                            onClick={() => setRecordingVaccine(v)}
                          >
                            Record
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}

      {recordingVaccine && (
        <RecordVaccineDialog vaccine={recordingVaccine} onClose={() => setRecordingVaccine(null)} />
      )}
    </div>
  );
}

function AddChildDialog({ motherId, onClose }) {
  const createChild = useMutation(api.children.createChild);
  const createVaccinationSchedule = useMutation(api.vaccinations.createVaccinationSchedule);
  const [form, setForm] = useState({ name: '', dateOfBirth: '', gender: 'female', birthWeight: '', birthFacility: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.dateOfBirth) return;
    setLoading(true);
    try {
      const childId = await createChild({
        motherId,
        name: form.name,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        birthWeight: form.birthWeight ? parseFloat(form.birthWeight) : undefined,
        birthFacility: form.birthFacility || undefined,
      });
      await createVaccinationSchedule({ childId, dateOfBirth: form.dateOfBirth });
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
        <DialogHeader><DialogTitle>Add Child</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div>
            <Label>Child's Full Name *</Label>
            <Input className="mt-1" placeholder="e.g. Kofi Mensah" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div>
            <Label>Date of Birth *</Label>
            <Input type="date" className="mt-1" value={form.dateOfBirth} max={new Date().toISOString().split('T')[0]} onChange={e => setForm(f => ({ ...f, dateOfBirth: e.target.value }))} />
          </div>
          <div>
            <Label>Gender</Label>
            <div className="flex gap-3 mt-1">
              {[{ v: 'female', l: 'Girl', e: '👧' }, { v: 'male', l: 'Boy', e: '👦' }].map(({ v, l, e }) => (
                <button key={v} onClick={() => setForm(f => ({ ...f, gender: v }))} className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${form.gender === v ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-purple-100 text-gray-600'}`}>
                  {e} {l}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Birth Weight (kg)</Label>
              <Input type="number" className="mt-1" placeholder="e.g. 3.2" value={form.birthWeight} onChange={e => setForm(f => ({ ...f, birthWeight: e.target.value }))} />
            </div>
            <div>
              <Label>Birth Facility</Label>
              <Input className="mt-1" placeholder="Hospital name" value={form.birthFacility} onChange={e => setForm(f => ({ ...f, birthFacility: e.target.value }))} />
            </div>
          </div>
          <Button onClick={handleSubmit} disabled={loading || !form.name || !form.dateOfBirth} className="w-full">
            {loading ? 'Adding...' : 'Add Child & Create Schedule'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RecordVaccineDialog({ vaccine, onClose }) {
  const recordVaccination = useMutation(api.vaccinations.recordVaccination);
  const [form, setForm] = useState({ administeredDate: format(new Date(), 'yyyy-MM-dd'), batchNumber: '', facility: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await recordVaccination({
        id: vaccine._id,
        administeredDate: form.administeredDate,
        batchNumber: form.batchNumber || undefined,
        facility: form.facility || undefined,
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
        <DialogHeader><DialogTitle>Record Vaccination</DialogTitle></DialogHeader>
        <div className="p-3 bg-purple-50 rounded-xl mb-3">
          <p className="font-bold text-purple-700 text-sm">{vaccine.vaccineName}</p>
          <p className="text-xs text-purple-500">{vaccine.scheduledAge}</p>
        </div>
        <div className="space-y-3">
          <div>
            <Label>Date Administered *</Label>
            <Input type="date" className="mt-1" value={form.administeredDate} onChange={e => setForm(f => ({ ...f, administeredDate: e.target.value }))} />
          </div>
          <div>
            <Label>Facility</Label>
            <Input className="mt-1" placeholder="Health facility name" value={form.facility} onChange={e => setForm(f => ({ ...f, facility: e.target.value }))} />
          </div>
          <div>
            <Label>Batch Number <span className="text-gray-400">(optional)</span></Label>
            <Input className="mt-1" placeholder="Vaccine batch number" value={form.batchNumber} onChange={e => setForm(f => ({ ...f, batchNumber: e.target.value }))} />
          </div>
          <Button onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? 'Saving...' : 'Record Vaccination'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
