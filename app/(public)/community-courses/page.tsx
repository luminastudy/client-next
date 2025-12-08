'use client'

import { useTranslation } from 'react-i18next'
import Link from 'next/link'

/**
 * Community Courses Page (CSR)
 * Allows users to add and manage community-driven course repositories
 * Uses client-side rendering due to Redux state management
 */
export default function CommunityCoursesPage() {
  const { t } = useTranslation()

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          {t('communityCourses.title', { defaultValue: 'Community Courses' })}
        </h1>
        <p className="text-lg text-gray-600">
          {t('communityCourses.description', {
            defaultValue:
              'Discover and add courses from the community. Connect your own Git repositories to learn from open-source course materials.',
          })}
        </p>
      </div>

      <div className="mb-8 rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-xl font-semibold">
          {t('communityCourses.addRepository', {
            defaultValue: 'Add a Repository',
          })}
        </h2>
        <p className="mb-4 text-gray-600">
          {t('communityCourses.addRepositoryDescription', {
            defaultValue:
              'Enter the Git provider, organization, and repository name to add a community course.',
          })}
        </p>

        <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
          <p className="text-gray-600">
            {t('communityCourses.formComingSoon', {
              defaultValue:
                'The community courses form will be available once the full component migration is complete.',
            })}
          </p>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-xl font-semibold">
          {t('communityCourses.suggested.title', {
            defaultValue: 'Suggested Courses',
          })}
        </h2>
        <p className="mb-4 text-gray-600">
          {t('communityCourses.suggested.description', {
            defaultValue:
              'Get started with these popular community courses curated by our team.',
          })}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900">
              luminastudy/lumina-course-template
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              A template for creating Lumina-compatible courses
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/courses/"
            className="inline-block rounded-lg bg-primary-600 px-6 py-2 font-medium text-white hover:bg-primary-700"
          >
            {t('browseCourses', { defaultValue: 'Browse All Courses' })}
          </Link>
        </div>
      </div>
    </main>
  )
}
