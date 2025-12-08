'use client'

import { useEffect } from 'react'
import { useI18nContext } from '@/lib/i18n'

/**
 * Updates the document's lang and dir attributes based on current language
 * This component should be placed in the root layout
 */
export function DocumentLanguageUpdater() {
  const { language, languageConfig, isReady } = useI18nContext()

  useEffect(() => {
    if (!isReady || typeof document === 'undefined') return

    // Update document language attribute
    document.documentElement.lang = language

    // Update document direction attribute
    document.documentElement.dir = languageConfig.direction

    // Update font based on language
    if (language === 'he') {
      document.body.classList.add('font-heebo')
      document.body.classList.remove('font-inter')
    } else {
      document.body.classList.add('font-inter')
      document.body.classList.remove('font-heebo')
    }
  }, [language, languageConfig, isReady])

  // This component doesn't render anything
  return null
}
