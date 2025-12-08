'use client'

import { useTranslation } from 'react-i18next'

/**
 * Skip to content link for keyboard accessibility
 * Allows users to skip navigation and jump directly to main content
 */
export function SkipToContent() {
  const { t } = useTranslation()

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white focus:outline-none"
    >
      {t('skipToContent', { defaultValue: 'Skip to content' })}
    </a>
  )
}
