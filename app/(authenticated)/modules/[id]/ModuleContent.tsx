'use client'

import { useSearchParams } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { useAuth } from 'react-oidc-context'
import { useEffect, useState } from 'react'

interface ModuleContentProps {
  moduleId: string
}

/**
 * Module Page Content (Client Component)
 * Displays module content and sub-modules
 * Requires authentication
 */
export function ModuleContent({ moduleId }: ModuleContentProps) {
  const searchParams = useSearchParams()
  const { t } = useTranslation()
  const auth = useAuth()
  const [isMounted, setIsMounted] = useState(false)

  const fromCourse = searchParams.get('fromCourse')

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render auth-dependent content during SSG
  if (!isMounted) {
    return <ModulePageSkeleton />
  }

  // Handle placeholder route
  if (moduleId === 'placeholder') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-6">
          <Link href="/courses/" className="text-primary-600 hover:underline">
            &larr; Back to Courses
          </Link>
        </div>
        <h1 className="mb-4 text-3xl font-bold">Module</h1>
        <p className="text-gray-600">
          Module data will be available when navigating from a course page.
        </p>
      </main>
    )
  }

  // Show loading while checking auth
  if (auth.isLoading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="flex items-center justify-center py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        {fromCourse ? (
          <Link
            href={`/courses/${fromCourse}/`}
            className="text-primary-600 hover:underline"
          >
            &larr; {t('backToCourse', { defaultValue: 'Back to Course' })}
          </Link>
        ) : (
          <Link href="/courses/" className="text-primary-600 hover:underline">
            &larr; {t('backToCourses', { defaultValue: 'Back to Courses' })}
          </Link>
        )}
      </div>

      <div className="rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          {t('module', { defaultValue: 'Module' })}
        </h1>
        <p className="mb-4 text-gray-600">
          {t('moduleId', { defaultValue: 'Module ID' })}: {moduleId}
        </p>

        <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
          <p className="text-gray-600">
            {t('moduleContentComingSoon', {
              defaultValue:
                'Module content will be displayed here once the full component migration is complete.',
            })}
          </p>
        </div>
      </div>
    </main>
  )
}

function ModulePageSkeleton() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="animate-pulse">
        <div className="mb-6 h-4 w-32 rounded bg-gray-200" />
        <div className="rounded-lg bg-white p-8 shadow-md">
          <div className="mb-4 h-8 w-48 rounded bg-gray-200" />
          <div className="h-4 w-64 rounded bg-gray-200" />
        </div>
      </div>
    </main>
  )
}
