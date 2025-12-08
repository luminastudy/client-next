'use client'

import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'

/**
 * 404 Not Found Page
 * Client component for i18n support
 */
export default function NotFound() {
  const { t } = useTranslation()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Show basic 404 during SSR
  if (!isMounted) {
    return <NotFoundSkeleton />
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="mb-2 text-9xl font-bold text-gray-200">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">
          {t('notFound.title', { defaultValue: 'Page Not Found' })}
        </h2>
        <p className="mb-8 text-gray-600">
          {t('notFound.description', {
            defaultValue:
              "Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.",
          })}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-block rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            {t('goToHome', { defaultValue: 'Go Home' })}
          </Link>
          <Link
            href="/courses/"
            className="inline-block rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            {t('browseCourses', { defaultValue: 'Browse Courses' })}
          </Link>
        </div>
      </div>
    </main>
  )
}

function NotFoundSkeleton() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-md text-center">
        <h1 className="mb-2 text-9xl font-bold text-gray-200">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">Page Not Found</h2>
        <p className="mb-8 text-gray-600">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Go Home
        </Link>
      </div>
    </main>
  )
}
