import { useState } from 'react';

export const useI18n = () => {
  const [locale, setLocale] = useState('en');

  const t = (key: string) => {
    // Very simple mock translation
    return `${key} (${locale})`;
  };

  return { locale, setLocale, t };
};
