import React, { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { getGestationalAge } from '@/lib/helpers';
import { WEEKLY_TIPS, getWeekTip } from '@/lib/ghsData';
import { Card, CardContent } from '@/components/ui/card';
import AudioTip from '@/components/shared/AudioTip';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Lightbulb, Heart, Baby, Utensils, Calendar } from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Tips', icon: Lightbulb },
  { id: 'symptoms', label: 'Symptoms', icon: Heart },
  { id: 'baby', label: 'Baby', icon: Baby },
  { id: 'nutrition', label: 'Nutrition', icon: Utensils },
  { id: 'preparation', label: 'Preparation', icon: Calendar },
];

const STATIC_TIPS = [
  { week: 4, category: 'nutrition', titleEn: 'Start Folic Acid', contentEn: 'Start taking folic acid (400mcg) daily if you haven\'t already. It prevents neural tube defects in your developing baby.' },
  { week: 8, category: 'symptoms', titleEn: 'Managing Morning Sickness', contentEn: 'Try eating dry crackers or plain biscuits before getting out of bed. Small frequent meals help more than 3 large ones.' },
  { week: 12, category: 'preparation', titleEn: 'First ANC Visit', contentEn: 'Your first antenatal care visit is due. Bring your NHIS card, ID, and any previous health records.' },
  { week: 16, category: 'baby', titleEn: 'Baby\'s First Movements', contentEn: 'You may start feeling baby\'s movements soon — called "quickening". These feel like gentle flutters or bubbles at first.' },
  { week: 20, category: 'preparation', titleEn: 'Halfway Milestone', contentEn: 'You\'ve reached the halfway point! Start thinking about your birth plan and where you want to deliver your baby.' },
  { week: 24, category: 'nutrition', titleEn: 'Iron & Calcium', contentEn: 'Eat iron-rich foods like kontomire and beans with Vitamin C (oranges) to improve absorption. Calcium from milk and small fish builds baby\'s bones.' },
  { week: 28, category: 'baby', titleEn: 'Count Baby\'s Kicks', contentEn: 'From 28 weeks, count baby\'s kicks. You should feel at least 10 movements in 2 hours. Less than this? Contact your midwife.' },
  { week: 32, category: 'preparation', titleEn: 'Prepare Your Hospital Bag', contentEn: 'Pack your bag now: NHIS card, ID, change of clothes, pads, baby clothes, and any medications prescribed.' },
  { week: 36, category: 'symptoms', titleEn: 'Signs of Labour', contentEn: 'Know the signs: regular contractions every 5-10 minutes, waters breaking, or a "show" (mucus plug). Go to the hospital immediately.' },
  { week: 40, category: 'preparation', titleEn: 'Your Due Date', contentEn: 'Your due date is here! Stay calm, stay active with gentle walks, and head to the health facility when labour signs begin.' },
  { week: 0, category: 'symptoms', titleEn: 'When to Seek Emergency Care', contentEn: 'Go to hospital immediately for: heavy bleeding, no fetal movement for 12 hours, severe headache with swelling, convulsions, or difficulty breathing.' },
  { week: 0, category: 'nutrition', titleEn: 'Ghana Foods During Pregnancy', contentEn: 'Kenkey with fish, palm nut soup with kontomire, garden egg stew with eggs — traditional Ghanaian foods are nutritious and culturally appropriate during pregnancy.' },
  { week: 0, category: 'baby', titleEn: 'Breastfeeding Benefits', contentEn: 'Breast milk is the perfect food for your baby for the first 6 months. It builds immunity, is always available, and costs nothing. Ask your midwife about positioning and latching.' },
  { week: 0, category: 'preparation', titleEn: 'NHIS for Maternal Care', contentEn: 'Under Ghana\'s NHIS, antenatal care, delivery, and postnatal care are FREE. Ensure your NHIS card is valid. Register your newborn within 6 weeks.' },
];

export default function HealthTips() {
  const { motherId, language } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');

  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');
  const week = pregnancy ? getGestationalAge(pregnancy.lmpDate) : 0;
  const currentTip = getWeekTip(week);

  const filteredTips = STATIC_TIPS.filter(tip =>
    activeCategory === 'all' || tip.category === activeCategory
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">Health Tips</h2>
        <p className="text-sm text-gray-500 mt-0.5">Practical guides for a healthy pregnancy</p>
        <p className="text-xs text-purple-400 italic">Ahoɔden Nsɛm</p>
      </div>

      {/* Featured tip for current week */}
      {week > 0 && currentTip && (
        <Card className="bg-gradient-to-br from-purple-600 to-pink-600 border-0 text-white">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-white/80 text-xs font-medium mb-1">This Week's Tip — Week {week}</p>
                <p className="font-bold text-base">Featured Advice</p>
              </div>
              <AudioTip text={language === 'twi' && currentTip.tw ? currentTip.tw : currentTip.en} />
            </div>
            <p className="text-white/90 text-sm leading-relaxed mt-2">
              {language === 'twi' && currentTip.tw ? currentTip.tw : currentTip.en}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {CATEGORIES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveCategory(id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium shrink-0 transition-all ${
              activeCategory === id
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-600 border-purple-100 hover:border-purple-300'
            }`}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tips list */}
      <div className="space-y-3">
        {filteredTips.map((tip, i) => (
          <Card key={i} className="nk-card">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-2 flex-1">
                  <span className="text-xl shrink-0">
                    {tip.category === 'nutrition' ? '🥗' :
                     tip.category === 'symptoms' ? '💊' :
                     tip.category === 'baby' ? '👶' :
                     tip.category === 'preparation' ? '📋' : '💡'}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-[#1e1b4b] text-sm">{tip.titleEn}</p>
                      {tip.week > 0 && (
                        <span className="text-[10px] text-purple-500 bg-purple-50 px-1.5 py-0.5 rounded-full">Week {tip.week}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{tip.contentEn}</p>
                  </div>
                </div>
                <AudioTip text={tip.contentEn} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
