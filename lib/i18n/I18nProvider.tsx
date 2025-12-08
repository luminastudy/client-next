'use client'

import { type ReactNode, useEffect, useState, createContext, useContext } from 'react'
import { I18nextProvider } from 'react-i18next'
import { initI18n, i18n, changeLanguage, getCurrentLanguage } from './init'
import { type Language, LANGUAGE_CONFIGS, type LanguageConfig } from './types'

interface I18nContextValue {
  language: Language
  changeLanguage: (lang: Language) => Promise<void>
  isReady: boolean
  languageConfig: LanguageConfig
}

const I18nContext = createContext<I18nContextValue | null>(null)

interface I18nProviderProps {
  children: ReactNode
}

/**
 * I18n Provider for Next.js
 * i18n is initialized synchronously on module load, so it's always ready
 * This provider sets up language change listeners and tracks current language
 */
export function I18nProvider({ children }: I18nProviderProps) {
  const [isReady, setIsReady] = useState(false)
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    // Set up language change listeners and document attributes
    initI18n().then(() => {
      setLanguage(getCurrentLanguage())
      setIsReady(true)
    })

    // Listen for language changes
    const handleLanguageChange = (lng: string) => {
      setLanguage(lng as Language)
    }

    i18n.on('languageChanged', handleLanguageChange)

    return () => {
      i18n.off('languageChanged', handleLanguageChange)
    }
  }, [])

  const handleChangeLanguage = async (lang: Language) => {
    await changeLanguage(lang)
  }

  const contextValue: I18nContextValue = {
    language,
    changeLanguage: handleChangeLanguage,
    isReady,
    languageConfig: LANGUAGE_CONFIGS[language],
  }

  // i18n is initialized synchronously, so we always wrap with I18nextProvider
  return (
    <I18nContext.Provider value={contextValue}>
      <I18nextProvider i18n={i18n}>
        {children}
      </I18nextProvider>
    </I18nContext.Provider>
  )
}

/**
 * Default context value for SSR/SSG when provider isn't mounted
 */
const defaultContextValue: I18nContextValue = {
  language: 'en',
  changeLanguage: async () => {},
  isReady: false,
  languageConfig: LANGUAGE_CONFIGS.en,
}

/**
 * Hook to access i18n context
 * Returns default values during SSR/SSG when provider isn't available
 */
export function useI18nContext(): I18nContextValue {
  const context = useContext(I18nContext)
  // Return default value during SSR/SSG instead of throwing
  return context ?? defaultContextValue
}
