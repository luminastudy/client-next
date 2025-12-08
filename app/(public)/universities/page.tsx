'use client'

import { useTranslation } from 'react-i18next'
import Link from 'next/link'

/**
 * Universities List Page (CSR)
 * Lists all available universities
 */
export default function UniversitiesPage() {
  const { t } = useTranslation()

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold text-gray-900">
        {t('universities', { defaultValue: 'Universities' })}
      </h1>

      <p className="mb-8 text-lg text-gray-600">
        {t('universitiesDescription', {
          defaultValue:
            'Explore courses from top universities around the world.',
        })}
      </p>

      <div className="rounded-lg border border-gray-200 p-8 text-center">
        <p className="text-lg text-gray-600">
          {t('universitiesComingSoon', {
            defaultValue:
              'University listings will be displayed here once the API is configured.',
          })}
        </p>
        <Link
          href="/courses/"
          className="mt-4 inline-block rounded-lg bg-primary-600 px-6 py-2 font-medium text-white hover:bg-primary-700"
        >
          {t('browseCourses', { defaultValue: 'Browse Courses' })}
        </Link>
      </div>
    </main>
  )
}
