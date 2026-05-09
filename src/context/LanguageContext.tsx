import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { translations } from '../locales/translations';
import type { Language } from '../locales/translations';

// Recursive type for fetching keys
type RecursiveKeyOf<TObj extends object> = {
  [TKey in keyof TObj & (string | number)]: TObj[TKey] extends any[] ? `${TKey}` : TObj[TKey] extends object
    ? `${TKey}` | `${TKey}.${RecursiveKeyOf<TObj[TKey]>}`
    : `${TKey}`;
}[keyof TObj & (string | number)];

export type TxKeyPath = RecursiveKeyOf<typeof translations.en>;

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: TxKeyPath) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Set document direction for RTL support
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key: TxKeyPath): string => {
    const keys = key.split('.');
    let result: any = translations[language];
    for (const k of keys) {
      if (result[k] === undefined) {
          // Fallback to English if Arabic translation is missing
          let fallback: any = translations['en'];
          for (const fk of keys) {
              if (fallback[fk] === undefined) return key;
              fallback = fallback[fk];
          }
          return fallback as string;
      }
      result = result[k];
    }
    return result as string;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
