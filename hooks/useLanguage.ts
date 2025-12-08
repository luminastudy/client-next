'use client'

import { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from 'react-oidc-context'
import {
  changeLanguage as changeI18nLanguage,
  getCurrentLanguage,
} from '@/lib/i18n/init'
import {
  type Language,
  LANGUAGE_CONFIGS,
  isValidLanguage,
  getLanguageDirection,
} from '@/lib/i18n/types'

/**
 * Pure i18next language management hook
 * Uses i18next as single source of truth with automatic localStorage persistence
 * No Redux dependencies for language state
 */
export function useLanguage() {
  const { i18n } = useTranslation()
  const auth = useAuth()

  // Get current language from i18next (single source of truth)
  const language = getCurrentLanguage()

  // Check authentication from OIDC
  const isAuthenticated = auth.isAuthenticated

  /**
   * Change the application language
   * Uses i18next with automatic localStorage persistence
   */
  const changeLanguage = useCallback(
    async (newLanguage: Language) => {
      if (!isValidLanguage(newLanguage)) {
        console.error('[useLanguage] Invalid language:', newLanguage)
        return
      }

      try {
        // Change language via i18next (automatically persists to localStorage)
        await changeI18nLanguage(newLanguage)

        // TODO: Persist to database if user is authenticated
        // This would use the userApi.updateSettings mutation
        if (isAuthenticated) {
          console.log('[useLanguage] Language changed to:', newLanguage, '(would sync to DB)')
        }
      } catch (error) {
        console.error('[useLanguage] Failed to change language:', error)
      }
    },
    [isAuthenticated]
  )

  /**
   * Get available language configurations
   */
  const availableConfigs = useMemo(() => {
    return [
      LANGUAGE_CONFIGS.en,
      LANGUAGE_CONFIGS.he,
      LANGUAGE_CONFIGS.es,
    ]
  }, [])

  const languageConfig = LANGUAGE_CONFIGS[language]
  const isRTL = getLanguageDirection(language) === 'rtl'

  return {
    // Current state
    language,
    isRTL,
    languageConfig,
    direction: isRTL ? 'rtl' : 'ltr',

    // Actions
    changeLanguage,

    // Utilities
    isValidLanguage,
    getLanguageDirection,

    // Available languages
    availableLanguages: ['en', 'he', 'es'] as const,
    availableConfigs,

    // i18n instance access
    i18n,
  }
}
