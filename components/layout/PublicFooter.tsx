'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'

/**
 * Public Footer with Links
 * Client component for i18n support
 */
export function PublicFooter() {
  const { t } = useTranslation()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Show simple footer during SSR
  if (!isMounted) {
    return (
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Lumina Study. All rights reserved.
        </div>
      </footer>
    )
  }

  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold text-primary-600">
              {t('appName', { defaultValue: 'Lumina' })}
            </Link>
            <p className="mt-2 text-sm text-gray-600">
              {t('footerTagline', {
                defaultValue: 'Personalized learning roadmaps for everyone.',
              })}
            </p>
          </div>

          {/* Learn */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              {t('footerLearn', { defaultValue: 'Learn' })}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/courses/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('courses', { defaultValue: 'Courses' })}
                </Link>
              </li>
              <li>
                <Link
                  href="/community-courses/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('communityCourses.title', { defaultValue: 'Community Courses' })}
                </Link>
              </li>
              <li>
                <Link
                  href="/universities/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('universities', { defaultValue: 'Universities' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              {t('footerCompany', { defaultValue: 'Company' })}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('about', { defaultValue: 'About' })}
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('howItWorks.pageTitle', { defaultValue: 'How It Works' })}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('contactUsTitle', { defaultValue: 'Contact' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              {t('footerLegal', { defaultValue: 'Legal' })}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/terms/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('tos.title', { defaultValue: 'Terms of Service' })}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('privacy.title', { defaultValue: 'Privacy Policy' })}
                </Link>
              </li>
              <li>
                <Link
                  href="/support/"
                  className="text-gray-600 hover:text-gray-900"
                >
                  {t('support', { defaultValue: 'Support' })}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {t('appName', { defaultValue: 'Lumina Study' })}.{' '}
          {t('allRightsReserved', { defaultValue: 'All rights reserved.' })}
        </div>
      </div>
    </footer>
  )
}
