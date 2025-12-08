/**
 * Supported languages in the application
 */
export type Language = 'en' | 'he' | 'es'

/**
 * Language configuration interface
 */
export interface LanguageConfig {
  code: Language
  name: string
  nativeName: string
  direction: 'ltr' | 'rtl'
  flag: string
}

/**
 * All supported language configurations
 */
export const LANGUAGE_CONFIGS: Record<Language, LanguageConfig> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    direction: 'ltr',
    flag: '🇺🇸',
  },
  he: {
    code: 'he',
    name: 'Hebrew',
    nativeName: 'עברית',
    direction: 'rtl',
    flag: '🇮🇱',
  },
  es: {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    direction: 'ltr',
    flag: '🇪🇸',
  },
}

/**
 * Check if a string is a valid language code
 */
export function isValidLanguage(lang: string | undefined | null): lang is Language {
  return lang === 'en' || lang === 'he' || lang === 'es'
}

/**
 * Get the text direction for a language
 */
export function getLanguageDirection(lang: Language): 'ltr' | 'rtl' {
  return LANGUAGE_CONFIGS[lang].direction
}
