'use client'

import { useTranslation } from 'react-i18next'

/**
 * Terms of Service Page (SSG with client-side i18n)
 * Explains the rules for using the application
 */
export default function TermsPage() {
  const { t } = useTranslation()
  const currentDate = new Date().toLocaleDateString()

  const sections = [
    'acceptance',
    'description',
    'eligibility',
    'account',
    'usage',
    'content',
    'userContent',
    'privacy',
    'fees',
    'termination',
    'disclaimers',
    'limitation',
    'changes',
    'contact',
  ]

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex flex-col gap-6">
        <header className="border-b border-gray-200 pb-6">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            {t('tos.title')}
          </h1>
          <p className="text-sm text-gray-600">
            {t('tos.lastUpdated', { date: currentDate })}
          </p>
        </header>

        <div className="prose max-w-none">
          {sections.map((section) => (
            <section key={section} className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                {t(`tos.sections.${section}.title`)}
              </h2>
              <div className="leading-relaxed text-gray-700">
                {t(`tos.sections.${section}.content`)}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-8 border-t border-gray-200 pt-6">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">{t('tos.sections.contact.content')}</p>
            <p>
              &copy; {new Date().getFullYear()} {t('appName')}. All rights
              reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
