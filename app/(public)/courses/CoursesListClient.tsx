'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import { SearchInput } from '@/components/ui'

interface CourseData {
  id: string
  name: string
  description: string
}

interface CoursesListClientProps {
  courses: CourseData[]
}

/**
 * Client component for courses list with search/filter functionality
 * Receives pre-fetched courses from server component
 */
export function CoursesListClient({ courses }: CoursesListClientProps) {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState('')

  // Filter courses based on search query
  const filteredCourses = useMemo(() => {
    if (!searchQuery.trim()) {
      return courses
    }

    const query = searchQuery.toLowerCase()
    return courses.filter(
      (course) =>
        course.name.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query)
    )
  }, [courses, searchQuery])

  return (
    <>
      {/* Search bar */}
      <div className="mb-8">
        <SearchInput
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery('')}
          placeholder={t('searchCourses', { defaultValue: 'Search courses...' })}
          fullWidth
          size="lg"
        />
      </div>

      {/* Results count */}
      {searchQuery && (
        <p className="mb-4 text-sm text-gray-500">
          {filteredCourses.length === 0
            ? t('noCoursesFound', { defaultValue: 'No courses found matching your search.' })
            : t('coursesFound', {
                count: filteredCourses.length,
                defaultValue: `Found ${filteredCourses.length} course${filteredCourses.length === 1 ? '' : 's'}`,
              })}
        </p>
      )}

      {/* Courses grid or empty state */}
      {filteredCourses.length === 0 ? (
        <EmptyState
          hasSearch={!!searchQuery}
          onClearSearch={() => setSearchQuery('')}
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </>
  )
}

function CourseCard({ course }: { course: CourseData }) {
  const { t } = useTranslation()

  return (
    <Link
      href={`/courses/${course.id}/`}
      className="group block rounded-xl border border-gray-200 p-6 transition-shadow hover:shadow-lg"
    >
      <h2 className="mb-2 text-xl font-semibold group-hover:text-primary-600">
        {course.name}
      </h2>
      <p className="line-clamp-3 text-sm text-gray-600">{course.description}</p>
      <div className="mt-4">
        <span className="text-sm font-medium text-primary-600 group-hover:underline">
          {t('viewCourse', { defaultValue: 'View Course' })} →
        </span>
      </div>
    </Link>
  )
}

function EmptyState({
  hasSearch,
  onClearSearch,
}: {
  hasSearch: boolean
  onClearSearch: () => void
}) {
  const { t } = useTranslation()

  if (hasSearch) {
    return (
      <div className="rounded-lg bg-gray-50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
          <svg
            className="h-6 w-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <p className="mb-4 text-gray-500">
          {t('noSearchResults', { defaultValue: 'No courses match your search.' })}
        </p>
        <button
          onClick={onClearSearch}
          className="text-sm font-medium text-primary-600 hover:underline"
        >
          {t('clearSearch', { defaultValue: 'Clear search' })}
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-lg bg-gray-50 p-8 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <svg
          className="h-6 w-6 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      </div>
      <p className="mb-4 text-gray-500">
        {t('noCoursesAvailable', { defaultValue: 'No courses available at the moment.' })}
      </p>
      <p className="text-sm text-gray-400">
        {t('checkBackLater', { defaultValue: 'Check back later for new courses.' })}
      </p>
    </div>
  )
}
