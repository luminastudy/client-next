import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Course Not Found | Lumina',
  description: 'The course you are looking for could not be found.',
}

/**
 * Course Not Found Page (SSG)
 * Displayed when a course cannot be found
 */
export default function CourseNotFoundPage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center">
      {/* Decorative icon */}
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-100">
        <svg
          className="h-12 w-12 text-primary-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      </div>

      <h1 className="mb-4 text-3xl font-bold text-gray-900">
        Course Not Found
      </h1>

      <p className="mb-8 text-lg text-gray-600">
        The course you&apos;re looking for doesn&apos;t exist or may have been removed.
        Try browsing our available courses or institutions.
      </p>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          href="/courses/"
          className="rounded-lg bg-primary-600 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700"
        >
          Browse Courses
        </Link>
        <Link
          href="/universities/"
          className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Browse Institutions
        </Link>
      </div>
    </main>
  )
}
