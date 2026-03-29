import React, { createContext, useContext, useState } from 'react';

/**
 * Language Context for English/Gujarati support
 * Provides language state and translation function
 */
const LanguageContext = createContext();

/**
 * Translation dictionary for English and Gujarati
 */
const translations = {
  en: {
    // Header
    logout: 'Logout',
    // Dashboard
    dashboard: 'Dashboard',
    welcome: 'Welcome Back',
    childOverview: 'Child Overview',
    attendance: 'Attendance',
    homework: 'Homework & Tasks',
    exams: 'Exams & Results',
    learningProgress: 'Learning Progress',
    activities: 'Activities & Rewards',
    fees: 'Fees & Payments',
    reports: 'Reports & Downloads',
    announcements: 'Announcements',
    // Common
    download: 'Download',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
  },
  gu: {
    // Header
    logout: 'લૉગઆઉટ',
    // Dashboard
    dashboard: 'ડેશબોર્ડ',
    welcome: 'સ્વાગત છે',
    childOverview: 'બાળકની માહિતી',
    attendance: 'હાજરી',
    homework: 'ગૃહકાર્ય અને કાર્યો',
    exams: 'પરીક્ષાઓ અને પરિણામો',
    learningProgress: 'શીખવાની પ્રગતિ',
    activities: 'પ્રવૃત્તિઓ અને પુરસ્કારો',
    fees: 'ફી અને ચુકવણીઓ',
    reports: 'રિપોર્ટ્સ અને ડાઉનલોડ',
    announcements: 'જાહેરાતો',
    // Common
    download: 'ડાઉનલોડ',
    submit: 'સબમિટ',
    cancel: 'રદ કરો',
    save: 'સાચવો',
    edit: 'સંપાદિત કરો',
    delete: 'કાઢી નાખો',
    close: 'બંધ કરો',
  },
};

/**
 * Language Provider Component
 */
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // 'en' or 'gu'

  // Toggle between English and Gujarati
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'gu' : 'en'));
  };

  // Get translation for a key
  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

/**
 * Custom hook to use language context
 */
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
