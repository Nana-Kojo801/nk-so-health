import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from '@/contexts/AppContext';

// Layout
import Sidebar from '@/components/layout/Sidebar';
import BottomNav from '@/components/layout/BottomNav';
import TopBar from '@/components/layout/TopBar';
import PageWrapper from '@/components/layout/PageWrapper';

// Shared
import SplashScreen from '@/components/shared/SplashScreen';
import OfflineBanner from '@/components/shared/OfflineBanner';

// Pages
import Onboarding from '@/pages/Onboarding';
import Dashboard from '@/pages/Dashboard';
import PregnancyJourney from '@/pages/PregnancyJourney';
import AntenatalVisits from '@/pages/AntenatalVisits';
import DangerSigns from '@/pages/DangerSigns';
import Immunisation from '@/pages/Immunisation';
import GrowthMonitor from '@/pages/GrowthMonitor';
import NutritionGuide from '@/pages/NutritionGuide';
import HealthTips from '@/pages/HealthTips';
import CHWDashboard from '@/pages/CHWDashboard';
import EmergencyScreen from '@/pages/EmergencyScreen';
import Profile from '@/pages/Profile';
import Settings from '@/pages/Settings';

function AppLayout({ children }) {
  const { language, toggleLanguage } = useApp();

  return (
    <div className="min-h-screen bg-[#faf5ff]">
      <OfflineBanner />
      <Sidebar />
      <TopBar language={language} onLanguageToggle={toggleLanguage} />
      <PageWrapper>
        {children}
      </PageWrapper>
      <BottomNav />
    </div>
  );
}

export default function App() {
  const { onboardingComplete } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onDone={() => setShowSplash(false)} />;
  }

  if (!onboardingComplete) {
    return <Onboarding />;
  }

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/pregnancy" element={<PregnancyJourney />} />
        <Route path="/visits" element={<AntenatalVisits />} />
        <Route path="/danger-signs" element={<DangerSigns />} />
        <Route path="/immunisation" element={<Immunisation />} />
        <Route path="/growth" element={<GrowthMonitor />} />
        <Route path="/nutrition" element={<NutritionGuide />} />
        <Route path="/health-tips" element={<HealthTips />} />
        <Route path="/chw" element={<CHWDashboard />} />
        <Route path="/emergency" element={<EmergencyScreen />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}
