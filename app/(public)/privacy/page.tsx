'use client'

import { useTranslation } from 'react-i18next'

/**
 * Privacy Policy Page (SSG with client-side i18n)
 * Details how user information is handled
 */
export default function PrivacyPage() {
  const { t } = useTranslation()
  const currentDate = new Date().toLocaleDateString()

  const sections = [
    'introduction',
    'informationCollected',
    'howWeUse',
    'informationSharing',
    'dataStorage',
    'dataRetention',
    'userRights',
    'cookies',
    'childrensPrivacy',
    'internationalTransfers',
    'thirdPartyLinks',
    'changes',
    'contact',
    'consent',
  ]

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex flex-col gap-6">
        <header className="border-b border-gray-200 pb-6">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            {t('privacy.title')}
          </h1>
          <p className="text-sm text-gray-600">
            {t('privacy.lastUpdated', { date: currentDate })}
          </p>
        </header>

        <div className="prose max-w-none">
          {sections.map((section) => (
            <section key={section} className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-gray-900">
                {t(`privacy.sections.${section}.title`)}
              </h2>
              <div className="leading-relaxed text-gray-700">
                {t(`privacy.sections.${section}.content`)}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-8 border-t border-gray-200 pt-6">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">{t('privacy.sections.contact.content')}</p>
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
