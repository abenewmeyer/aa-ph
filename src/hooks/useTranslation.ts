'use client';

import { useContext } from 'react';
import { LanguageContext } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export const useTranslation = () => {
  const { language } = useContext(LanguageContext);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return { t, language };
};
