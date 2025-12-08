'use client'

import { useTranslation } from 'react-i18next'

// Support phone number from environment
const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE_NUMBER || ''

/**
 * Contact Page (SSG with client-side i18n)
 * Provides contact information for support requests
 */
export default function ContactPage() {
  const { t } = useTranslation()

  // Split the translation to handle the phone number as a link
  const contactText = t('contactUsPrompt', { phone: '{{PHONE}}' })
  const parts = contactText.split('{{PHONE}}')

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-gray-900">{t('contactUsTitle')}</h1>

        <div className="rounded-lg bg-white p-6 shadow-md">
          <p className="text-gray-700">
            {parts[0]}
            {SUPPORT_PHONE && (
              <a
                href={`tel:${SUPPORT_PHONE}`}
                className="text-blue-600 underline hover:text-blue-800"
              >
                {SUPPORT_PHONE}
              </a>
            )}
            {parts[1]}
          </p>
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
