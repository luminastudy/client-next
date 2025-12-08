'use client'

import { useTranslation } from 'react-i18next'

/**
 * About Page (SSG with client-side i18n)
 * Provides information about the application and its mission
 */
export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-gray-900">{t('aboutTitle')}</h1>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            {t('aboutMissionTitle')}
          </h2>
          <p className="mb-4 text-gray-700">{t('aboutMissionDescription')}</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            {t('aboutFeaturesTitle')}
          </h2>
          <ul className="list-inside list-disc space-y-2 text-gray-700">
            <li>{t('aboutFeature1')}</li>
            <li>{t('aboutFeature2')}</li>
            <li>{t('aboutFeature3')}</li>
            <li>{t('aboutFeature4')}</li>
          </ul>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">
            {t('aboutContactTitle')}
          </h2>
          <p className="text-gray-700">{t('aboutContactDescription')}</p>
        </div>
      </div>
    </main>
  )
}
