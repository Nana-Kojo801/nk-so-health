import React, { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useApp } from '@/contexts/AppContext';
import { getGestationalAge } from '@/lib/helpers';
import { getNutritionAdvice } from '@/lib/openRouter';
import { PREGNANCY_NUTRITION } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { Sparkles, Utensils } from 'lucide-react';

const TRIMESTER_FOODS = {
  1: [
    { food: "Folic acid foods", examples: "Kontomire, beans, avocado pear", benefit: "Prevents neural tube defects", emoji: "🥬" },
    { food: "Ginger", examples: "Ginger tea, ginger biscuits", benefit: "Relieves morning sickness", emoji: "🫚" },
    { food: "Crackers & toast", examples: "Crackers, plain bread", benefit: "Settles nausea, provides energy", emoji: "🍞" },
    { food: "Lean proteins", examples: "Eggs, beans, chicken", benefit: "Baby organ development", emoji: "🥚" },
    { food: "Citrus fruits", examples: "Oranges, lime, pineapple", benefit: "Vitamin C & immune support", emoji: "🍊" },
  ],
  2: [
    { food: "Iron-rich foods", examples: "Kontomire, liver (mod), palm nut soup", benefit: "Prevents anaemia, feeds growing baby", emoji: "🥬" },
    { food: "Calcium foods", examples: "Milk, small fish with bones, fermented dairy", benefit: "Baby's bones and teeth development", emoji: "🥛" },
    { food: "Omega-3 fish", examples: "Tilapia, herrings, sardines", benefit: "Brain and eye development", emoji: "🐟" },
    { food: "Whole grains", examples: "Oats, brown rice, millet", benefit: "Sustained energy, fibre", emoji: "🌾" },
    { food: "Colourful vegetables", examples: "Tomatoes, peppers, carrots", benefit: "Vitamins and antioxidants", emoji: "🍅" },
  ],
  3: [
    { food: "Protein for baby weight", examples: "Eggs, beans, chicken, fish", benefit: "Baby gains final weight for birth", emoji: "🍳" },
    { food: "Small frequent meals", examples: "Light soups, small portions", benefit: "Less heartburn as baby grows", emoji: "🥣" },
    { food: "Water-rich foods", examples: "Watermelon, cucumber, oranges", benefit: "Reduces swelling and stays hydrated", emoji: "🍉" },
    { food: "Low-salt foods", examples: "Fresh foods, reduce processed", benefit: "Manages blood pressure and swelling", emoji: "🧂" },
    { food: "Energy for labour", examples: "Plantain, yam, kenkey", benefit: "Build energy stores for birth", emoji: "🌿" },
  ],
};

export default function NutritionGuide() {
  const { motherId, language } = useApp();
  const [aiAdvice, setAiAdvice] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('guide');

  const pregnancy = useQuery(api.pregnancies.getActivePregnancy, motherId ? { motherId } : 'skip');

  const week = pregnancy ? getGestationalAge(pregnancy.lmpDate) : 0;
  const trimester = week <= 13 ? 1 : week <= 27 ? 2 : 3;

  useEffect(() => {
    if (week > 0) {
      setAiLoading(true);
      getNutritionAdvice(week).then(advice => {
        setAiAdvice(advice);
        setAiLoading(false);
      });
    }
  }, [week]);

  const trimesterFoods = TRIMESTER_FOODS[trimester] || TRIMESTER_FOODS[2];
  const trimLabel = trimester === 1 ? 'First Trimester' : trimester === 2 ? 'Second Trimester' : 'Third Trimester';

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#1e1b4b]">Nutrition Guide</h2>
        <p className="text-sm text-gray-500 mt-0.5">Food advice for a healthy pregnancy in Ghana</p>
        <p className="text-xs text-purple-400 italic">Aduane Nhyeso</p>
      </div>

      {/* Tab selector */}
      <div className="flex bg-purple-50 rounded-xl p-1">
        {[
          { v: 'guide', l: 'Food Guide' },
          { v: 'avoid', l: 'Avoid' },
          { v: 'tips', l: 'General Tips' },
        ].map(({ v, l }) => (
          <button
            key={v}
            onClick={() => setActiveTab(v)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === v ? 'bg-white text-purple-700 shadow-sm' : 'text-gray-500'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {activeTab === 'guide' && (
        <div className="space-y-4">
          {/* AI Advice */}
          {(aiAdvice || aiLoading) && (
            <Card className="bg-gradient-to-br from-purple-600 to-purple-800 border-0">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="size-4 text-purple-300" />
                  <p className="text-purple-200 text-xs font-medium">
                    {week > 0 ? `Week ${week} Nutrition Tip` : 'Nutrition Tip'}
                  </p>
                </div>
                {aiLoading ? (
                  <div className="flex items-center gap-2">
                    <LoadingSpinner size="sm" />
                    <p className="text-white/70 text-xs">Getting personalised advice...</p>
                  </div>
                ) : (
                  <p className="text-white text-sm leading-relaxed">{aiAdvice}</p>
                )}
              </CardContent>
            </Card>
          )}

          {week > 0 && (
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-3">
              <p className="text-xs font-bold text-purple-700">
                {trimLabel} Focus Foods
                <span className="ml-2 font-normal text-purple-500">Week {week}</span>
              </p>
            </div>
          )}

          <div className="space-y-3">
            {trimesterFoods.map((item, i) => (
              <Card key={i} className="nk-card">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{item.emoji}</span>
                    <div>
                      <p className="font-bold text-[#1e1b4b] text-sm">{item.food}</p>
                      <p className="text-xs text-gray-500 mt-0.5 italic">{item.examples}</p>
                      <div className="mt-2 flex items-start gap-1.5">
                        <span className="text-emerald-500 text-xs shrink-0">✓</span>
                        <p className="text-xs text-emerald-700">{item.benefit}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* All recommended foods */}
          <h3 className="font-bold text-[#1e1b4b] text-sm mt-2">All Recommended Foods</h3>
          <div className="grid grid-cols-2 gap-3">
            {PREGNANCY_NUTRITION.map((item, i) => (
              <Card key={i} className="nk-card">
                <CardContent className="p-3">
                  <div className="text-2xl mb-1">{item.emoji}</div>
                  <p className="font-semibold text-[#1e1b4b] text-xs">{item.food}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">{item.benefit}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'avoid' && (
        <div className="space-y-3">
          <p className="text-sm text-gray-600">Avoid or limit these during pregnancy:</p>
          {[
            { emoji: "🍺", food: "Alcohol", reason: "Causes birth defects and developmental problems", severity: "high" },
            { emoji: "🚬", food: "Smoking / secondhand smoke", reason: "Low birth weight, preterm birth, SIDS risk", severity: "high" },
            { emoji: "🐟", food: "High mercury fish", reason: "Shark, swordfish, king mackerel — limit to once/week", severity: "medium" },
            { emoji: "🥩", food: "Raw or undercooked meat", reason: "Risk of listeria, salmonella, toxoplasmosis", severity: "high" },
            { emoji: "🥚", food: "Raw eggs", reason: "Risk of salmonella infection", severity: "medium" },
            { emoji: "🧀", food: "Unpasteurised cheese/milk", reason: "Risk of listeria — choose pasteurised dairy", severity: "medium" },
            { emoji: "☕", food: "Excess caffeine", reason: "Limit to 200mg/day (about 1-2 cups)", severity: "medium" },
            { emoji: "🧂", food: "Very salty foods", reason: "Can raise blood pressure, worsen swelling", severity: "low" },
            { emoji: "🫙", food: "Herbal remedies", reason: "Many herbs are unsafe in pregnancy — ask your midwife", severity: "medium" },
            { emoji: "🏚️", food: "Contaminated water", reason: "Always use clean, treated water for drinking and cooking", severity: "high" },
          ].map(({ emoji, food, reason, severity }) => (
            <Card key={food} className={`border ${severity === 'high' ? 'border-red-200 bg-red-50' : severity === 'medium' ? 'border-amber-200 bg-amber-50' : 'border-blue-200 bg-blue-50'}`}>
              <CardContent className="p-3 flex items-start gap-3">
                <span className="text-2xl">{emoji}</span>
                <div>
                  <p className="font-bold text-[#1e1b4b] text-sm">{food}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{reason}</p>
                </div>
                <Badge variant={severity === 'high' ? 'destructive' : severity === 'medium' ? 'warning' : 'default'} className="shrink-0 text-[10px]">
                  {severity === 'high' ? 'Avoid' : 'Limit'}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'tips' && (
        <div className="space-y-3">
          {[
            { title: "Eat 5 small meals", tip: "Instead of 3 big meals, eat 5 smaller ones throughout the day to reduce heartburn and nausea.", emoji: "🥗" },
            { title: "Take your iron supplements", tip: "Take your prescribed iron tablets with orange juice — Vitamin C helps absorption. Avoid taking with tea or milk.", emoji: "💊" },
            { title: "Stay hydrated", tip: "Drink at least 8-10 glasses of clean water daily. Coconut water is also excellent for electrolytes.", emoji: "💧" },
            { title: "Eat before bed if nauseous", tip: "Keep crackers or plain biscuits by your bed and eat a few before getting up in the morning.", emoji: "🌙" },
            { title: "NHIS covers maternity nutrition", tip: "Your NHIS card covers vitamins and supplements prescribed during antenatal visits — ask your midwife.", emoji: "🏥" },
            { title: "Cook vegetables lightly", tip: "Lightly steam or cook vegetables to preserve vitamins. Avoid overcooking kontomire and leafy greens.", emoji: "👩‍🍳" },
            { title: "Handwashing before eating", tip: "Always wash hands before preparing food and eating to prevent food poisoning and infections.", emoji: "🙌" },
          ].map(({ title, tip, emoji }) => (
            <Card key={title} className="nk-card">
              <CardContent className="p-4 flex items-start gap-3">
                <span className="text-2xl">{emoji}</span>
                <div>
                  <p className="font-bold text-[#1e1b4b] text-sm">{title}</p>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{tip}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
