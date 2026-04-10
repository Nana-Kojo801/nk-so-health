import React, { useState, useRef, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { getGestationalAge, getBabySize, getTrimesterLabel } from '@/lib/helpers';
import { getWeekTip } from '@/lib/ghsData';
import { getPregnancyTip } from '@/lib/openRouter';
import { BABY_SIZE_BY_WEEK } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AudioTip from '@/components/shared/AudioTip';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Sparkles, ChevronRight } from 'lucide-react';

const TRIMESTER_INFO = {
  1: { label: 'First Trimester', weeks: '1–13', color: 'from-purple-600 to-indigo-600', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', tagline: 'Foundation — Your baby is forming', emoji: '🌱' },
  2: { label: 'Second Trimester', weeks: '14–27', color: 'from-pink-500 to-purple-600', bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-700', tagline: 'Growth — Baby is moving!', emoji: '🌸' },
  3: { label: 'Third Trimester', weeks: '28–40', color: 'from-amber-500 to-pink-500', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', tagline: 'Preparation — Getting ready for birth', emoji: '✨' },
};

const WEEK_DETAILS = {
  8: { developing: ["Heart beating 150bpm", "Facial features forming", "Major organs developing"], motherFeels: "Morning sickness peak", nutrition: "Ginger tea or biscuits help with nausea" },
  12: { developing: ["Fingers and toes formed", "Can make facial expressions", "Kidneys working"], motherFeels: "Nausea often eases after week 12", nutrition: "Increase folate: eat beans and dark leafy greens" },
  16: { developing: ["Can hear sounds", "Facial muscles moving", "About 11cm long"], motherFeels: "May feel first movements (quickening)", nutrition: "Iron-rich kontomire and beans to prevent anaemia" },
  20: { developing: ["Halfway milestone!", "Can suck thumb", "Taste buds developing"], motherFeels: "Movements getting stronger", nutrition: "Calcium from milk, small fish for baby's bones" },
  24: { developing: ["Opens and closes eyes", "Sleep/wake cycles", "Building fat reserves"], motherFeels: "Back pain and leg cramps may increase", nutrition: "Plenty of water, avoid salty and processed foods" },
  28: { developing: ["Eyes can focus", "Brain grows rapidly", "Size of an eggplant"], motherFeels: "Baby movements should be felt regularly", nutrition: "Protein from eggs and beans for baby's growth" },
  32: { developing: ["Moving to birth position", "Lungs nearly ready", "Gaining weight fast"], motherFeels: "Braxton Hicks contractions", nutrition: "Small frequent meals as stomach gets squeezed" },
  36: { developing: ["Organs fully developed", "Into birth position", "Fine hair (lanugo) shedding"], motherFeels: "Baby may 'drop' lower into pelvis", nutrition: "Light, easy-to-digest foods as you prepare" },
  40: { developing: ["Fully ready for birth!", "3–4kg average weight", "Ready to meet the world"], motherFeels: "Signs of labour any time now", nutrition: "Light snacks for energy during early labour" },
};

export default function PregnancyJourney() {
  const { motherId, language } = useApp();
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [aiTip, setAiTip] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const timelineRef = useRef(null);

  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');
  const mother = useQuery(api.mothers.getMother, motherId ? { id: motherId } : 'skip');

  const currentWeek = pregnancy ? getGestationalAge(pregnancy.lmpDate) : 0;
  const activeWeek = selectedWeek ?? currentWeek;

  useEffect(() => {
    if (currentWeek > 0 && timelineRef.current) {
      const el = document.getElementById(`week-node-${currentWeek}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentWeek]);

  useEffect(() => {
    if (selectedWeek && mother?.region) {
      setAiLoading(true);
      getPregnancyTip(selectedWeek, mother.region).then(tip => {
        setAiTip(tip);
        setAiLoading(false);
      });
    }
  }, [selectedWeek, mother?.region]);

  const babySize = getBabySize(activeWeek);
  const weekTip = getWeekTip(activeWeek);

  function getWeekDetails(week) {
    const keys = Object.keys(WEEK_DETAILS).map(Number).filter(w => w <= week).sort((a, b) => b - a);
    return WEEK_DETAILS[keys[0]] || WEEK_DETAILS[8];
  }

  function getTrimester(w) {
    if (w <= 13) return 1;
    if (w <= 27) return 2;
    return 3;
  }

  if (!motherId) return null;
  if (pregnancy === undefined) return <div className="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>;

  const details = getWeekDetails(activeWeek);
  const trimester = getTrimester(activeWeek);
  const trimInfo = TRIMESTER_INFO[trimester];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">Pregnancy Journey</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          {pregnancy ? `You are at Week ${currentWeek} of 40` : 'Your week-by-week guide'}
        </p>
        <p className="text-xs text-purple-400 italic">Awoɔ Akwan</p>
      </div>

      {/* Timeline */}
      <div>
        <div
          ref={timelineRef}
          className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 -mx-1 px-1"
        >
          {Array.from({ length: 40 }, (_, i) => i + 1).map(week => {
            const isPast = week < currentWeek;
            const isCurrent = week === currentWeek;
            const isSelected = week === activeWeek;
            const weekTrimester = getTrimester(week);
            const trimColors = {
              1: { active: 'bg-purple-600 text-white', past: 'bg-purple-200 text-purple-600', future: 'bg-white border border-purple-200 text-gray-400' },
              2: { active: 'bg-pink-600 text-white', past: 'bg-pink-200 text-pink-600', future: 'bg-white border border-pink-200 text-gray-400' },
              3: { active: 'bg-amber-500 text-white', past: 'bg-amber-200 text-amber-600', future: 'bg-white border border-amber-200 text-gray-400' },
            };
            const tc = trimColors[weekTrimester];

            return (
              <button
                key={week}
                id={`week-node-${week}`}
                onClick={() => setSelectedWeek(week)}
                className={`flex-shrink-0 size-10 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${isCurrent ? `ring-2 ring-offset-2 ${weekTrimester === 1 ? 'ring-purple-400' : weekTrimester === 2 ? 'ring-pink-400' : 'ring-amber-400'} scale-110` : ''}
                  ${isSelected && !isCurrent ? 'ring-2 ring-gray-400 ring-offset-1' : ''}
                  ${isCurrent ? tc.active : isPast ? tc.past : tc.future}
                `}
              >
                {week}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-center text-gray-400 mt-1">Tap a week to see details</p>
      </div>

      {/* Active Week Details */}
      <div>
        <Card className="nk-card overflow-hidden">
          <div className={`bg-gradient-to-br ${trimInfo.color} p-4 text-white`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-xs">Week {activeWeek}</p>
                <p className="text-xl font-bold">{babySize.name} {babySize.emoji}</p>
                <p className="text-white/80 text-xs mt-0.5">Size: ~{babySize.size}</p>
              </div>
              <div className="text-5xl">{babySize.emoji}</div>
            </div>
          </div>
          <CardContent className="p-4 space-y-4">
            {/* Development */}
            <div>
              <p className="text-xs font-bold text-purple-600 mb-2">Baby's Development</p>
              <ul className="space-y-1.5">
                {details.developing.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-purple-400 mt-0.5 shrink-0">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mother's experience */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-purple-50 rounded-xl p-3">
                <p className="text-xs font-bold text-purple-600 mb-1">How you may feel</p>
                <p className="text-xs text-gray-600 leading-relaxed">{details.motherFeels}</p>
              </div>
              <div className="bg-emerald-50 rounded-xl p-3">
                <p className="text-xs font-bold text-emerald-600 mb-1">Nutrition tip</p>
                <p className="text-xs text-gray-600 leading-relaxed">{details.nutrition}</p>
              </div>
            </div>

            {/* Health Tip */}
            {weekTip && (
              <div className="bg-[#faf5ff] rounded-xl p-3 border border-purple-100">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-bold text-purple-600">Health Tip</p>
                  <AudioTip text={language === 'twi' && weekTip.tw ? weekTip.tw : weekTip.en} />
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {language === 'twi' && weekTip.tw ? weekTip.tw : weekTip.en}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* AI Insight Card */}
      {(aiTip || aiLoading) && (
        <Card className="bg-gradient-to-br from-purple-600 to-purple-800 border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="size-4 text-purple-300" />
              <p className="text-purple-200 text-xs font-medium">NkɔsoHealth AI says...</p>
            </div>
            {aiLoading ? (
              <div className="flex items-center gap-2">
                <LoadingSpinner size="sm" className="text-white" />
                <p className="text-white/70 text-xs">Getting personalised tip...</p>
              </div>
            ) : (
              <p className="text-white text-sm leading-relaxed">{aiTip}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Trimester Cards */}
      <div className="space-y-3">
        <h3 className="font-bold text-[#1e1b4b] text-sm">Pregnancy Trimesters</h3>
        {[1, 2, 3].map(t => {
          const info = TRIMESTER_INFO[t];
          const isCurrent = getTrimester(currentWeek) === t;
          return (
            <Card key={t} className={`${info.bg} border ${info.border}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{info.emoji}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className={`font-bold text-sm ${info.text}`}>{info.label}</p>
                      {isCurrent && <Badge variant="default" className="text-[10px] py-0">Current</Badge>}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">Weeks {info.weeks}</p>
                    <p className="text-xs text-gray-600 mt-1">{info.tagline}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Baby Size All Weeks */}
      <div>
        <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Baby Size Guide (All 40 Weeks)</h3>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(BABY_SIZE_BY_WEEK)
            .filter((_, i) => i % 2 === 0 || true)
            .map(([week, info]) => (
              <button
                key={week}
                onClick={() => setSelectedWeek(parseInt(week))}
                className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all ${
                  parseInt(week) === activeWeek
                    ? 'bg-purple-50 border-purple-300'
                    : 'bg-white border-purple-100 hover:border-purple-200'
                }`}
              >
                <span className="text-xl shrink-0">{info.emoji}</span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1e1b4b]">Week {week}</p>
                  <p className="text-[10px] text-gray-500 truncate">{info.name}</p>
                  <p className="text-[10px] text-purple-500">{info.size}</p>
                </div>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}
