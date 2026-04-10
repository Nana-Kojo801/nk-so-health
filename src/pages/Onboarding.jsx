import React, { useState } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import NkɔsoLogo from '@/components/shared/NkɔsoLogo';
import { GHANA_REGIONS, BLOOD_GROUPS, RELATIONSHIPS } from '@/lib/constants';
import { calculateEDD, getGestationalAge } from '@/lib/helpers';
import { useApp } from '@/contexts/AppContext';
import { format, addDays } from 'date-fns';
import { CheckCircle2, ChevronRight, ChevronLeft, Baby, Stethoscope } from 'lucide-react';

const TOTAL_STEPS = 4;

export default function Onboarding() {
  const { completeOnboarding } = useApp();
  const createMother = useMutation(api.mothers.createMother);
  const createPregnancy = useMutation(api.pregnancies.createPregnancy);
  const createVisitSchedule = useMutation(api.visits.createVisitSchedule);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Step 1
  const [userType, setUserType] = useState('mother');

  // Step 2 — Profile
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    age: '',
    region: '',
    district: '',
    community: '',
    language: 'english',
    nhisNumber: '',
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelationship: '',
  });

  // Step 3 — Pregnancy
  const [pregnancyInfo, setPregnancyInfo] = useState({
    status: 'pregnant', // pregnant | delivered | tracking
    lmpDate: '',
    gravida: '1',
    bloodGroup: '',
    hasCHW: 'no',
    chwPhone: '',
  });

  const [result, setResult] = useState(null);

  const regions = Object.keys(GHANA_REGIONS);
  const districts = profile.region ? GHANA_REGIONS[profile.region] || [] : [];

  const edd = pregnancyInfo.lmpDate ? calculateEDD(pregnancyInfo.lmpDate) : null;
  const gestAge = pregnancyInfo.lmpDate ? getGestationalAge(pregnancyInfo.lmpDate) : 0;

  const handleNext = () => {
    if (step < TOTAL_STEPS) setStep(s => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(s => s - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const motherId = await createMother({
        name: profile.name,
        phone: profile.phone,
        age: parseInt(profile.age) || 25,
        region: profile.region,
        district: profile.district,
        community: profile.community,
        language: profile.language,
        nhisNumber: profile.nhisNumber || undefined,
        emergencyContact: {
          name: profile.emergencyName,
          phone: profile.emergencyPhone,
          relationship: profile.emergencyRelationship || 'Other',
        },
      });

      if (pregnancyInfo.status === 'pregnant' && pregnancyInfo.lmpDate) {
        const pregnancyId = await createPregnancy({
          motherId,
          lmpDate: pregnancyInfo.lmpDate,
          gestationalAge: gestAge,
          gravida: parseInt(pregnancyInfo.gravida) || 1,
          parity: Math.max(0, (parseInt(pregnancyInfo.gravida) || 1) - 1),
          riskLevel: 'low',
          bloodGroup: pregnancyInfo.bloodGroup || undefined,
        });

        await createVisitSchedule({
          pregnancyId,
          motherId,
          lmpDate: pregnancyInfo.lmpDate,
        });

        setResult({ motherId, pregnancyId, edd, gestAge });
      } else {
        setResult({ motherId, edd: null, gestAge: 0 });
      }

      setStep(4);
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDone = () => {
    completeOnboarding(result.motherId, userType);
  };

  return (
    <div className="min-h-screen bg-[#faf5ff] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-purple-100">
        <div className="kente-stripe">
          <div className="stripe-purple" /><div className="stripe-gold" /><div className="stripe-pink" />
        </div>
        <div className="flex items-center gap-3 px-5 py-4">
          <NkɔsoLogo size={32} />
          <div>
            <span className="text-purple-700 font-bold">Nkɔso</span>
            <span className="text-pink-600 font-semibold">Health</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="px-5 pt-5">
        <div className="flex items-center gap-2 mb-1">
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                s <= step ? 'bg-purple-600' : 'bg-purple-100'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-purple-400">Step {step} of {TOTAL_STEPS}</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 py-4 max-w-lg mx-auto w-full">

        {/* Step 1 — Who are you */}
        {step === 1 && (
          <div className="fade-in">
            <h2 className="text-2xl font-bold text-[#1e1b4b] mb-2">Welcome to NkɔsoHealth</h2>
            <p className="text-gray-500 mb-6 text-sm">Your maternal health companion. Who are you?</p>

            <div className="space-y-3">
              {[
                { value: 'mother', icon: Baby, label: 'I am pregnant or a new mother', sub: 'Track your pregnancy & child health' },
                { value: 'chw', icon: Stethoscope, label: 'I am a Community Health Worker', sub: 'Manage and support mothers in your community' },
              ].map(({ value, icon: Icon, label, sub }) => (
                <button
                  key={value}
                  onClick={() => setUserType(value)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                    userType === value
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-purple-100 bg-white hover:border-purple-300'
                  }`}
                >
                  <div className={`p-3 rounded-xl ${userType === value ? 'bg-purple-600' : 'bg-purple-100'}`}>
                    <Icon className={`size-6 ${userType === value ? 'text-white' : 'text-purple-600'}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1e1b4b] text-sm">{label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                  </div>
                  {userType === value && <CheckCircle2 className="size-5 text-purple-600 ml-auto shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Profile */}
        {step === 2 && (
          <div className="fade-in space-y-4">
            <h2 className="text-xl font-bold text-[#1e1b4b] mb-4">Tell us about yourself</h2>

            <div>
              <Label>Full Name *</Label>
              <Input
                className="mt-1"
                placeholder="e.g. Abena Mensah"
                value={profile.name}
                onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Phone Number *</Label>
                <Input
                  className="mt-1"
                  placeholder="0244 000 000"
                  type="tel"
                  value={profile.phone}
                  onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                />
              </div>
              <div>
                <Label>Age</Label>
                <Input
                  className="mt-1"
                  placeholder="25"
                  type="number"
                  min="15"
                  max="55"
                  value={profile.age}
                  onChange={e => setProfile(p => ({ ...p, age: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label>Region *</Label>
              <Select value={profile.region} onValueChange={v => setProfile(p => ({ ...p, region: v, district: '' }))}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select region" /></SelectTrigger>
                <SelectContent>
                  {regions.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            {profile.region && (
              <div>
                <Label>District</Label>
                <Select value={profile.district} onValueChange={v => setProfile(p => ({ ...p, district: v }))}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select district" /></SelectTrigger>
                  <SelectContent>
                    {districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div>
              <Label>Community / Town</Label>
              <Input
                className="mt-1"
                placeholder="e.g. Adabraka"
                value={profile.community}
                onChange={e => setProfile(p => ({ ...p, community: e.target.value }))}
              />
            </div>

            <div>
              <Label>Preferred Language</Label>
              <div className="flex gap-3 mt-2">
                {[{ v: 'english', l: 'English' }, { v: 'twi', l: 'Twi (Akan)' }].map(({ v, l }) => (
                  <button
                    key={v}
                    onClick={() => setProfile(p => ({ ...p, language: v }))}
                    className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                      profile.language === v ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-purple-100 text-gray-600'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label>NHIS Number <span className="text-gray-400">(optional)</span></Label>
              <Input
                className="mt-1"
                placeholder="NHIS number"
                value={profile.nhisNumber}
                onChange={e => setProfile(p => ({ ...p, nhisNumber: e.target.value }))}
              />
            </div>

            <div className="border-t border-purple-100 pt-4">
              <p className="font-semibold text-[#1e1b4b] text-sm mb-3">Emergency Contact</p>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Name *</Label>
                    <Input
                      className="mt-1"
                      placeholder="Contact name"
                      value={profile.emergencyName}
                      onChange={e => setProfile(p => ({ ...p, emergencyName: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label>Phone *</Label>
                    <Input
                      className="mt-1"
                      placeholder="Phone number"
                      type="tel"
                      value={profile.emergencyPhone}
                      onChange={e => setProfile(p => ({ ...p, emergencyPhone: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <Label>Relationship</Label>
                  <Select
                    value={profile.emergencyRelationship}
                    onValueChange={v => setProfile(p => ({ ...p, emergencyRelationship: v }))}
                  >
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select relationship" /></SelectTrigger>
                    <SelectContent>
                      {RELATIONSHIPS.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 — Pregnancy */}
        {step === 3 && (
          <div className="fade-in space-y-4">
            <h2 className="text-xl font-bold text-[#1e1b4b] mb-4">Your pregnancy status</h2>

            <div className="space-y-3">
              {[
                { v: 'pregnant', l: 'I am currently pregnant', sub: 'Track your antenatal journey' },
                { v: 'delivered', l: 'I just had my baby', sub: 'Track immunisations and growth' },
                { v: 'tracking', l: 'I am tracking my child only', sub: 'Child health monitoring' },
              ].map(({ v, l, sub }) => (
                <button
                  key={v}
                  onClick={() => setPregnancyInfo(p => ({ ...p, status: v }))}
                  className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all ${
                    pregnancyInfo.status === v
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-purple-100 bg-white hover:border-purple-300'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-[#1e1b4b] text-sm">{l}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                  </div>
                  {pregnancyInfo.status === v && <CheckCircle2 className="size-5 text-purple-600 ml-auto shrink-0" />}
                </button>
              ))}
            </div>

            {pregnancyInfo.status === 'pregnant' && (
              <div className="space-y-4 mt-4">
                <div>
                  <Label>Last Menstrual Period (LMP) *</Label>
                  <Input
                    type="date"
                    className="mt-1"
                    value={pregnancyInfo.lmpDate}
                    max={new Date().toISOString().split('T')[0]}
                    onChange={e => setPregnancyInfo(p => ({ ...p, lmpDate: e.target.value }))}
                  />
                  {edd && (
                    <div className="mt-2 p-3 bg-purple-50 rounded-xl border border-purple-100">
                      <p className="text-xs text-purple-600 font-medium">
                        Estimated Due Date: <strong>{format(edd, 'MMMM d, yyyy')}</strong>
                      </p>
                      <p className="text-xs text-purple-500 mt-0.5">
                        You are approximately <strong>Week {gestAge}</strong> of pregnancy
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Total Pregnancies (Gravida)</Label>
                    <Input
                      type="number"
                      className="mt-1"
                      min="1"
                      max="15"
                      value={pregnancyInfo.gravida}
                      onChange={e => setPregnancyInfo(p => ({ ...p, gravida: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label>Blood Group <span className="text-gray-400">(optional)</span></Label>
                    <Select
                      value={pregnancyInfo.bloodGroup}
                      onValueChange={v => setPregnancyInfo(p => ({ ...p, bloodGroup: v }))}
                    >
                      <SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        {BLOOD_GROUPS.map(bg => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Has a CHW been assigned to you?</Label>
                  <div className="flex gap-3 mt-2">
                    {[{ v: 'yes', l: 'Yes' }, { v: 'no', l: 'No / Not sure' }].map(({ v, l }) => (
                      <button
                        key={v}
                        onClick={() => setPregnancyInfo(p => ({ ...p, hasCHW: v }))}
                        className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                          pregnancyInfo.hasCHW === v ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-purple-100 text-gray-600'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4 — Ready! */}
        {step === 4 && result && (
          <div className="fade-in text-center py-4">
            <div className="size-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="size-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-[#1e1b4b] mb-2">You're all set!</h2>
            <p className="text-gray-500 text-sm mb-6">Your NkɔsoHealth profile has been created.</p>

            {result.edd && (
              <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl p-5 text-white text-left mb-4">
                <p className="text-purple-200 text-xs font-medium mb-1">YOUR DUE DATE</p>
                <p className="text-2xl font-bold">{format(result.edd, 'MMMM d, yyyy')}</p>
                <p className="text-purple-200 text-sm mt-1">Week {result.gestAge} of 40</p>
              </div>
            )}

            <p className="text-xs text-gray-400 mb-6">
              Welcome to your maternal health journey. NkɔsoHealth will guide you every step of the way.
            </p>

            <p className="text-sm italic text-purple-400">"Nkɔso na Ahoɔden"</p>
            <p className="text-xs text-gray-400">(Growth and Strength)</p>
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            {error}
          </div>
        )}
      </div>

      {/* Footer buttons */}
      <div className="sticky bottom-0 bg-white border-t border-purple-100 px-5 py-4 safe-area-bottom">
        <div className="flex gap-3 max-w-lg mx-auto">
          {step > 1 && step < 4 && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              <ChevronLeft className="size-4" />
              Back
            </Button>
          )}

          {step < 3 && (
            <Button onClick={handleNext} className="flex-1 bg-gradient-to-r from-purple-700 to-pink-600 border-0">
              Continue
              <ChevronRight className="size-4" />
            </Button>
          )}

          {step === 3 && (
            <Button
              onClick={handleSubmit}
              disabled={loading || !profile.name || !profile.phone}
              className="flex-1 bg-gradient-to-r from-purple-700 to-pink-600 border-0"
            >
              {loading ? 'Creating profile...' : 'Create my profile'}
              {!loading && <ChevronRight className="size-4" />}
            </Button>
          )}

          {step === 4 && (
            <Button
              onClick={handleDone}
              className="flex-1 bg-gradient-to-r from-purple-700 to-pink-600 border-0 h-12 text-base"
            >
              Go to my dashboard
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
