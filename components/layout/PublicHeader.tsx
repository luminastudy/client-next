'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { useI18nContext } from '@/lib/i18n'
import { useState, useEffect } from 'react'
import { LANGUAGE_CONFIGS, type Language } from '@/lib/i18n/types'

/**
 * Public Header with Navigation and Language Switcher
 * Client component for i18n support
 */
export function PublicHeader() {
  const { t } = useTranslation()
  const { language, changeLanguage, isReady } = useI18nContext()
  const [showLangMenu, setShowLangMenu] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleLanguageChange = async (lang: Language) => {
    await changeLanguage(lang)
    setShowLangMenu(false)
  }

  // Show simple header during SSR
  if (!isMounted || !isReady) {
    return (
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-xl font-bold text-primary-600" aria-label="Lumina - Home">
            Lumina
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Loading...</span>
          </div>
        </nav>
      </header>
    )
  }

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-primary-600" aria-label="Lumina - Home">
          {t('appName', { defaultValue: 'Lumina' })}
        </Link>

        <div className="flex items-center gap-6">
          {/* Main Navigation */}
          <div className="hidden items-center gap-4 sm:flex">
            <Link
              href="/courses/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              {t('courses', { defaultValue: 'Courses' })}
            </Link>
            <Link
              href="/community-courses/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              {t('communityCourses.title', { defaultValue: 'Community' })}
            </Link>
            <Link
              href="/about/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              {t('about', { defaultValue: 'About' })}
            </Link>
            <Link
              href="/support/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              {t('support', { defaultValue: 'Support' })}
            </Link>
          </div>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              aria-label={t('changeLanguage', { defaultValue: 'Change language' })}
            >
              <span>{LANGUAGE_CONFIGS[language].flag}</span>
              <span className="hidden sm:inline">
                {LANGUAGE_CONFIGS[language].nativeName}
              </span>
              <svg
                className={`h-4 w-4 transition-transform ${showLangMenu ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {showLangMenu && (
              <div className="absolute end-0 top-full z-50 mt-1 min-w-[140px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                {Object.values(LANGUAGE_CONFIGS).map((config) => (
                  <button
                    key={config.code}
                    onClick={() => handleLanguageChange(config.code)}
                    className={`flex w-full items-center gap-2 px-4 py-2 text-start text-sm hover:bg-gray-100 ${
                      language === config.code
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-700'
                    }`}
                  >
                    <span>{config.flag}</span>
                    <span>{config.nativeName}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
