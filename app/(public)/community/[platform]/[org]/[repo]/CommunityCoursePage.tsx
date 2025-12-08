'use client'

import { useTranslation } from 'react-i18next'
import Link from 'next/link'

interface CommunityCoursePageProps {
  platform: string
  org: string
  repo: string
}

/**
 * Community Course Page Content (Client Component)
 * Displays a specific community course from a Git repository
 */
export function CommunityCoursePage({ platform, org, repo }: CommunityCoursePageProps) {
  const { t } = useTranslation()

  // Handle placeholder route
  if (platform === 'placeholder' && org === 'placeholder' && repo === 'placeholder') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-6">
          <Link
            href="/community-courses/"
            className="text-primary-600 hover:underline"
          >
            &larr; Back to Community Courses
          </Link>
        </div>
        <h1 className="mb-4 text-3xl font-bold">Community Course</h1>
        <p className="text-gray-600">
          Community course data will be available when navigating from the community courses page.
        </p>
      </main>
    )
  }

  const repoUrl =
    platform === 'github'
      ? `https://github.com/${org}/${repo}`
      : `https://gitlab.com/${org}/${repo}`

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/community-courses/"
          className="text-primary-600 hover:underline"
        >
          &larr; {t('backToCommunity', { defaultValue: 'Back to Community Courses' })}
        </Link>
      </div>

      <div className="rounded-lg bg-white p-8 shadow-md">
        <div className="mb-6 flex items-center gap-4">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium capitalize text-gray-700">
            {platform}
          </span>
        </div>

        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          {org}/{repo}
        </h1>

        <p className="mb-6 text-gray-600">
          {t('communityCoursePage.description', {
            defaultValue: 'Community course from',
          })}{' '}
          {platform === 'github' ? 'GitHub' : 'GitLab'}
        </p>

        <div className="mb-8 flex flex-wrap gap-4">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
          >
            {t('viewOnGit', {
              defaultValue: `View on ${platform === 'github' ? 'GitHub' : 'GitLab'}`,
            })}
          </a>
        </div>

        <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
          <p className="text-gray-600">
            {t('communityCoursePage.contentComingSoon', {
              defaultValue:
                'Course content will be loaded here once the full component migration is complete.',
            })}
          </p>
        </div>
      </div>
    </main>
  )
}
