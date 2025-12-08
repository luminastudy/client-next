import type { Metadata } from 'next'
import { fetchCourses } from '@/lib/api/knowledge-base'
import { CoursesListClient } from './CoursesListClient'

export const metadata: Metadata = {
  title: 'Courses',
  description:
    'Browse our comprehensive collection of courses and start your learning journey today.',
}

// Enable ISR with 1 hour revalidation
export const revalidate = 3600

interface CourseData {
  id: string
  name: string
  description: string
}

/**
 * Courses Listing Page (SSG with ISR)
 * Pre-renders at build time, revalidates every hour
 * Client component handles search/filter functionality
 */
export default async function CoursesPage() {
  let courses: CourseData[] = []
  let error: string | null = null

  try {
    const response = await fetchCourses()
    courses = response.data.map(c => ({
      id: c.id,
      name: c.name,
      description: c.description,
    }))
  } catch (e) {
    console.error('Failed to fetch courses:', e)
    error = 'Failed to load courses. Please try again later.'
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8">
        <h1 className="mb-4 text-4xl font-bold">Courses</h1>
        <p className="text-lg text-gray-600">
          Explore our collection of courses designed to help you master new skills
          and knowledge.
        </p>
      </div>

      {error ? (
        <div className="rounded-lg bg-red-50 p-4 text-red-700">{error}</div>
      ) : (
        <CoursesListClient courses={courses} />
      )}
    </main>
  )
}
