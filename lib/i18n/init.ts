import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { isValidLanguage, type Language } from './types'

// Import translation dictionaries
import enTranslation from './dictionaries/en.json'
import heTranslation from './dictionaries/he.json'
import esTranslation from './dictionaries/es.json'

const resources = {
  en: { translation: enTranslation },
  he: { translation: heTranslation },
  es: { translation: esTranslation },
}

/**
 * Set document direction and language attributes
 */
export const updateDocumentLanguage = (language: Language): void => {
  if (typeof document !== 'undefined') {
    document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }
}

// Check if we're in browser environment
const isBrowser = typeof window !== 'undefined'

/**
 * Initialize i18n synchronously on module load
 * This ensures i18n is ready before any component uses useTranslation
 */
if (!i18n.isInitialized) {
  i18n.use(initReactI18next)

  // Only use LanguageDetector in browser (it accesses localStorage/navigator)
  if (isBrowser) {
    i18n.use(LanguageDetector)
  }

  i18n.init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'he', 'es'],
    lng: isBrowser ? undefined : 'en', // Default to 'en' on server, detect on client

    // Language detection configuration (only used in browser)
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      lookupLocalStorage: 'lumina-language',
      caches: ['localStorage'],
    },

    interpolation: {
      escapeValue: false, // React already escapes values
    },

    react: {
      useSuspense: false, // Disable suspense for SSG compatibility
    },
  })
}

/**
 * Initialize i18n (for backward compatibility and client-side setup)
 * Called from I18nProvider to set up language change listeners
 */
export const initI18n = async (): Promise<typeof i18n> => {
  // Set up language change listener (only on client)
  if (isBrowser && !i18n.hasLoadedNamespace('initialized-listeners')) {
    i18n.on('languageChanged', (lng) => {
      const language = isValidLanguage(lng) ? lng : 'en'
      updateDocumentLanguage(language)
      if (process.env.NODE_ENV === 'development') {
        console.log('[i18n] Language changed to:', language)
      }
    })

    // Initialize document language
    const currentLanguage = isValidLanguage(i18n.language) ? i18n.language : 'en'
    updateDocumentLanguage(currentLanguage)

    // Mark listeners as initialized
    i18n.addResourceBundle('initialized-listeners', 'translation', {})

    if (process.env.NODE_ENV === 'development') {
      console.log('[i18n] Initialized with language:', currentLanguage)
    }
  }

  return i18n
}

/**
 * Change the current language
 */
export const changeLanguage = async (language: Language): Promise<void> => {
  await i18n.changeLanguage(language)
}

/**
 * Get the current language
 */
export const getCurrentLanguage = (): Language => {
  const lang = i18n.language
  return isValidLanguage(lang) ? lang : 'en'
}

export { i18n }
