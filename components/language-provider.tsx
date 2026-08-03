'use client';

import { createContext, useContext, useState } from 'react';
import { LANGUAGES } from '@/lib/data';

type Ctx = { lang: string; setLang: (l: string) => void; t: (en: string, hi?: string, pa?: string) => string };
const LanguageContext = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (en) => en });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState('en');
  const t = (en: string, hi?: string, pa?: string) => {
    if (lang === 'hi' && hi) return hi;
    if (lang === 'pa' && pa) return pa;
    return en;
  };
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
export { LANGUAGES };
