import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [motherId, setMotherId] = useState(() => localStorage.getItem('nkosohealth_mother_id'));
  const [language, setLanguage] = useState(() => localStorage.getItem('nkosohealth_language') || 'english');
  const [userType, setUserType] = useState(() => localStorage.getItem('nkosohealth_user_type') || null);
  const [onboardingComplete, setOnboardingComplete] = useState(
    () => localStorage.getItem('nkosohealth_onboarded') === 'true'
  );

  const saveMotherId = (id) => {
    setMotherId(id);
    if (id) localStorage.setItem('nkosohealth_mother_id', id);
    else localStorage.removeItem('nkosohealth_mother_id');
  };

  const saveLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('nkosohealth_language', lang);
  };

  const saveUserType = (type) => {
    setUserType(type);
    localStorage.setItem('nkosohealth_user_type', type);
  };

  const completeOnboarding = (id, type) => {
    saveMotherId(id);
    saveUserType(type);
    setOnboardingComplete(true);
    localStorage.setItem('nkosohealth_onboarded', 'true');
  };

  const resetApp = () => {
    localStorage.removeItem('nkosohealth_mother_id');
    localStorage.removeItem('nkosohealth_language');
    localStorage.removeItem('nkosohealth_user_type');
    localStorage.removeItem('nkosohealth_onboarded');
    setMotherId(null);
    setLanguage('english');
    setUserType(null);
    setOnboardingComplete(false);
  };

  const toggleLanguage = () => {
    saveLanguage(language === 'english' ? 'twi' : 'english');
  };

  return (
    <AppContext.Provider value={{
      motherId,
      language,
      userType,
      onboardingComplete,
      saveMotherId,
      saveLanguage,
      saveUserType,
      completeOnboarding,
      resetApp,
      toggleLanguage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
