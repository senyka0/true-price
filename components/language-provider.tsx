'use client'

import { createContext, useState } from 'react'
import type { Language, CitySlug } from '@/lib/translations'
import { defaultCityForLang } from '@/lib/translations'

interface LanguageContextType {
  language: Language
  city: CitySlug | null
  setLanguage: (lang: Language) => void
  setCity: (city: CitySlug | null) => void
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'uk',
  city: null,
  setLanguage: () => {},
  setCity: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('uk')
  const [city, setCityState] = useState<CitySlug | null>(null)

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    const defaultCity = defaultCityForLang[lang]
    setCityState(defaultCity)
  }

  const setCity = (newCity: CitySlug | null) => {
    setCityState(newCity)
  }

  return (
    <LanguageContext.Provider value={{ language, city, setLanguage, setCity }}>
      {children}
    </LanguageContext.Provider>
  )
}
