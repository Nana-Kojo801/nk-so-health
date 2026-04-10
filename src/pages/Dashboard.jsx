import React, { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { Link, useNavigate } from 'react-router-dom';
import {
  getGestationalAge, getBabySize, getTrimesterLabel,
  getRelativeDateLabel, formatDate, getRiskColor, getInitials, getAvatarColor
} from '@/lib/helpers';
import { getWeekTip } from '@/lib/ghsData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import PregnancyProgressRing from '@/components/dashboard/PregnancyProgressRing';
import WelcomeBanner from '@/components/dashboard/WelcomeBanner';
import AudioTip from '@/components/shared/AudioTip';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import {
  Calendar, Syringe, Weight, AlertTriangle, Phone,
  ChevronRight, Sparkles, Baby, Heart, TrendingUp
} from 'lucide-react';
import { format, parseISO, differenceInDays } from 'date-fns';

export default function Dashboard() {
  const { motherId, language } = useApp();
  const navigate = useNavigate();

  const mother = useQuery(api.mothers.getMother, motherId ? { id: motherId } : 'skip');
  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');
  const upcomingVisit = useQuery(
    api.visits.getUpcomingVisit,
    pregnancy?._id ? { pregnancyId: pregnancy._id } : 'skip'
  );
  const activeAlerts = useQuery(
    api.safetyAlerts.getActiveAlerts,
    motherId ? { motherId } : 'skip'
  );
  const children = useQuery(
    api.children.getChildrenForMother,
    motherId ? { motherId } : 'skip'
  );

  if (!motherId) return null;
  if (mother === undefined) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" />
    </div>
  );

  const week = pregnancy ? getGestationalAge(pregnancy.lmpDate) : 0;
  const babySize = getBabySize(week);
  const trimester = getTrimester(week);
  const weekTip = getWeekTip(week);
  const hasActiveAlert = activeAlerts && activeAlerts.length > 0;
  const hasChildAlerts = false;
  const firstChild = children?.[0];

  function getTrimester(w) {
    if (w <= 13) return 1;
    if (w <= 27) return 2;
    return 3;
  }

  const trimesterColors = {
    1: 'from-purple-600 to-indigo-600',
    2: 'from-pink-600 to-purple-600',
    3: 'from-amber-500 to-pink-600',
  };

  return (
    <div className="space-y-4">
      {/* Welcome */}
      <WelcomeBanner name={mother?.name?.split(' ')[0]} language={language} />

      {/* MAIN: Pregnancy Progress Card */}
      {pregnancy && (
        <div className={`bg-gradient-to-br ${trimesterColors[trimester]} rounded-2xl p-5 text-white relative overflow-hidden`}>
          {/* Kente-inspired decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <div className="w-full h-full" style={{
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0, rgba(255,255,255,0.3) 2px, transparent 0, transparent 50%)',
              backgroundSize: '12px 12px'
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-white/80 text-xs font-medium mb-1 uppercase tracking-wide">
                {getTrimesterLabel(week)}
              </p>
              <p className="text-white/90 text-sm">
                Due {pregnancy.edd ? format(parseISO(pregnancy.edd), 'MMM d, yyyy') : '—'}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-2xl">{babySize.emoji}</span>
                <div>
                  <p className="text-white/90 text-xs">Your baby is the size of</p>
                  <p className="text-white font-semibold text-sm">{babySize.name}</p>
                </div>
              </div>
            </div>
            <PregnancyProgressRing week={week} totalWeeks={40} />
          </div>
        </div>
      )}

      {/* Quick Status Row */}
      <div className="grid grid-cols-2 gap-3">
        {/* Next ANC */}
        <Card className="nk-card">
          <CardContent className="p-3">
            <div className="flex items-start gap-2">
              <div className="p-2 rounded-xl bg-purple-50">
                <Calendar className="size-4 text-purple-600" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">Next ANC Visit</p>
                <p className="text-sm font-bold text-[#1e1b4b] leading-tight mt-0.5">
                  {upcomingVisit
                    ? getRelativeDateLabel(upcomingVisit.scheduledDate)
                    : pregnancy ? 'All visits done' : 'Not registered'
                  }
                </p>
                {upcomingVisit && (
                  <p className="text-[10px] text-gray-400 mt-0.5">Visit {upcomingVisit.visitNumber}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Level */}
        <Card className="nk-card">
          <CardContent className="p-3">
            <div className="flex items-start gap-2">
              <div className="p-2 rounded-xl bg-emerald-50">
                <Heart className="size-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium">Risk Level</p>
                {pregnancy ? (
                  <Badge variant={
                    pregnancy.riskLevel === 'high' ? 'destructive' :
                    pregnancy.riskLevel === 'medium' ? 'warning' : 'success'
                  } className="mt-1 text-xs">
                    {pregnancy.riskLevel?.toUpperCase() || 'LOW'}
                  </Badge>
                ) : (
                  <p className="text-sm text-gray-400 mt-1">N/A</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Baby growth */}
        <Card className="nk-card">
          <CardContent className="p-3">
            <div className="flex items-start gap-2">
              <div className="p-2 rounded-xl bg-pink-50">
                <TrendingUp className="size-4 text-pink-600" />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium">Last Growth</p>
                <p className="text-sm font-bold text-[#1e1b4b] mt-0.5">
                  {firstChild ? 'Check chart' : 'Not logged'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next vaccine */}
        <Card className="nk-card">
          <CardContent className="p-3">
            <div className="flex items-start gap-2">
              <div className="p-2 rounded-xl bg-amber-50">
                <Syringe className="size-4 text-amber-600" />
              </div>
              <div>
                <p className="text-[11px] text-gray-400 font-medium">Next Vaccine</p>
                <p className="text-sm font-bold text-[#1e1b4b] mt-0.5">
                  {firstChild ? 'View schedule' : 'No child added'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Danger Signs Alert */}
      {hasActiveAlert ? (
        <Card className="border-2 border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="size-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-700 text-sm">Active Danger Alert</p>
                <p className="text-red-600 text-xs mt-1">
                  You have {activeAlerts.length} unresolved danger sign{activeAlerts.length > 1 ? 's' : ''}.
                  Please seek medical attention.
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="sm"
              className="w-full mt-3"
              onClick={() => navigate('/danger-signs')}
            >
              View Danger Alerts
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="nk-card cursor-pointer hover:shadow-md transition-all" onClick={() => navigate('/danger-signs')}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50">
                  <AlertTriangle className="size-5 text-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-[#1e1b4b] text-sm">Danger Signs Check</p>
                  <p className="text-xs text-gray-500 mt-0.5">How are you feeling today?</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">Check now</span>
                <ChevronRight className="size-4 text-gray-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* This Week's Tip */}
      {pregnancy && weekTip && (
        <Card className="bg-gradient-to-br from-purple-600 to-purple-700 border-0">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-purple-300" />
                <p className="text-purple-200 text-xs font-medium">Week {week} Health Tip</p>
              </div>
              <AudioTip text={language === 'twi' && weekTip.tw ? weekTip.tw : weekTip.en} />
            </div>
            <p className="text-white text-sm leading-relaxed">
              {language === 'twi' && weekTip.tw ? weekTip.tw : weekTip.en}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Upcoming Events */}
      {upcomingVisit && (
        <Card className="nk-card">
          <CardContent className="p-4">
            <h3 className="font-bold text-[#1e1b4b] text-sm mb-3">Upcoming Events</h3>
            <div className="flex items-center gap-3 py-2.5 border-b border-purple-50 last:border-0">
              <div className="p-2 rounded-xl bg-purple-50 shrink-0">
                <Calendar className="size-4 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1e1b4b]">
                  ANC Visit {upcomingVisit.visitNumber}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {formatDate(upcomingVisit.scheduledDate)} · Week {upcomingVisit.gestationalWeek}
                </p>
              </div>
              <Badge variant="default" className="shrink-0 text-xs">
                {getRelativeDateLabel(upcomingVisit.scheduledDate)}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* CHW Contact */}
      {mother?.chwId && (
        <CHWContactCard chwId={mother.chwId} />
      )}

      {/* Baby This Week */}
      {pregnancy && week > 0 && (
        <Card className="nk-card">
          <CardContent className="p-4 pt-3">
            <Accordion type="single" collapsible>
              <AccordionItem value="baby" className="border-0">
                <AccordionTrigger className="py-2 hover:no-underline">
                  <div className="flex items-center gap-2">
                    <Baby className="size-4 text-pink-500" />
                    <span className="font-bold text-sm text-[#1e1b4b]">Baby This Week</span>
                    <span className="text-xl ml-1">{babySize.emoji}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <BabyWeekInfo week={week} babySize={babySize} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function CHWContactCard({ chwId }) {
  const chw = useQuery(api.chws.getCHW, { id: chwId });
  if (!chw) return null;

  return (
    <Card className="nk-card">
      <CardContent className="p-4">
        <p className="text-[11px] text-purple-500 font-medium uppercase tracking-wide mb-3">Community Health Worker</p>
        <div className="flex items-center gap-3">
          <div className={`size-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0`}>
            {(chw.name || 'C').slice(0, 1).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-[#1e1b4b] text-sm truncate">{chw.name}</p>
            <p className="text-xs text-gray-400 truncate">{chw.facilityName} · {chw.community}</p>
          </div>
          <div className="flex gap-2">
            <a href={`tel:${chw.phone}`}>
              <Button variant="outline" size="icon" className="size-9 border-purple-200">
                <Phone className="size-4 text-purple-600" />
              </Button>
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BabyWeekInfo({ week, babySize }) {
  const WEEK_INFO = {
    8: {
      development: ["Fingers and toes are forming", "Heart is beating at ~150bpm", "Brain is developing rapidly"],
      motherFeels: "Morning sickness may be at its peak",
      watchFor: "Severe vomiting preventing any food intake"
    },
    12: {
      development: ["Kidneys start producing urine", "All vital organs are formed", "Baby can make facial expressions"],
      motherFeels: "Nausea may start to ease",
      watchFor: "Spotting or cramping"
    },
    16: {
      development: ["Can hear sounds outside the womb", "Facial features becoming more defined", "About 11cm long now"],
      motherFeels: "May feel first gentle movements (quickening)",
      watchFor: "No movement felt after 20 weeks"
    },
    20: {
      development: ["Half way! All systems developing", "Can suck thumb", "Vernix coating developing"],
      motherFeels: "Baby movements become more regular",
      watchFor: "Severe back pain or pressure"
    },
    24: {
      development: ["Can open eyes", "Regular sleep and wake cycles", "Developing fat reserves"],
      motherFeels: "Backaches and leg cramps may increase",
      watchFor: "Swollen feet, hands, or face"
    },
    28: {
      development: ["Eyes can focus", "Brain rapidly developing", "Size of an eggplant 🍆"],
      motherFeels: "Baby movements are strong and regular",
      watchFor: "Less than 10 movements in 2 hours"
    },
    32: {
      development: ["Preparing for birth position", "Lungs nearly fully developed", "Gaining weight rapidly"],
      motherFeels: "Braxton Hicks contractions may begin",
      watchFor: "Regular contractions before 37 weeks"
    },
    36: {
      development: ["Most organs fully developed", "Moving into birth position", "Gaining final weight"],
      motherFeels: "May feel 'lightening' as baby drops",
      watchFor: "Signs of labour: regular contractions, water breaking"
    },
    40: {
      development: ["Fully ready for the world!", "Average weight 3-4 kg", "Ready for birth"],
      motherFeels: "Ready to meet your baby!",
      watchFor: "Any unusual symptoms — call your midwife"
    }
  };

  const closestWeek = Object.keys(WEEK_INFO)
    .map(Number)
    .filter(w => w <= week)
    .sort((a, b) => b - a)[0] || 8;

  const info = WEEK_INFO[closestWeek];

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-semibold text-purple-600 mb-1.5">Baby's development</p>
        <ul className="space-y-1">
          {info.development.map((d, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
              <span className="text-purple-400 mt-0.5">•</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-purple-50 rounded-xl p-3">
        <p className="text-xs font-semibold text-purple-600 mb-1">How you may feel</p>
        <p className="text-xs text-gray-600">{info.motherFeels}</p>
      </div>
      <div className="bg-amber-50 rounded-xl p-3">
        <p className="text-xs font-semibold text-amber-600 mb-1">Watch out for</p>
        <p className="text-xs text-gray-600">{info.watchFor}</p>
      </div>
    </div>
  );
}
