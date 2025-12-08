import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { fetchCourse, fetchAllCourseIds } from '@/lib/api/knowledge-base'

interface CoursePageProps {
  params: Promise<{ id: string }>
}

// Generate static params for all known courses at build time
export async function generateStaticParams() {
  const courseIds = await fetchAllCourseIds()

  // For static export, we need at least one param
  // Add a placeholder if no courses are available at build time
  if (courseIds.length === 0) {
    return [{ id: 'placeholder' }]
  }

  return courseIds.map((id) => ({ id }))
}

// For static export, we cannot use ISR - all routes must be known at build time
// When deploying with a Node.js server, uncomment these for ISR support:
// export const revalidate = 3600
// export const dynamicParams = true

// For static export, disable dynamic params
export const dynamicParams = false

// Generate metadata for SEO
export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { id } = await params
  const course = await fetchCourse(id)

  if (!course) {
    return {
      title: 'Course Not Found',
    }
  }

  return {
    title: course.name,
    description: course.description,
    openGraph: {
      title: `${course.name} | Lumina`,
      description: course.description,
      type: 'website',
    },
  }
}

/**
 * Course Detail Page (SSG with ISR)
 * Pre-renders known courses at build time, uses ISR for new courses
 */
export default async function CoursePage({ params }: CoursePageProps) {
  const { id } = await params
  const course = await fetchCourse(id)

  if (!course) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-gray-700">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/courses/" className="hover:text-gray-700">
              Courses
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900">{course.name}</li>
        </ol>
      </nav>

      {/* Course Header */}
      <header className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">{course.name}</h1>
        <p className="text-lg text-gray-600">{course.description}</p>
      </header>

      {/* Course Content - Client component will handle interactive features */}
      <div className="rounded-xl border border-gray-200 p-6">
        <h2 className="mb-4 text-xl font-semibold">Course Content</h2>
        <p className="text-gray-600">
          Course modules and interactive content will be loaded here.
        </p>

        {/* Modules placeholder */}
        {course.modules && Array.isArray(course.modules) && course.modules.length > 0 ? (
          <div className="mt-6 space-y-4">
            {(course.modules as { id: string; name: string }[]).map((module, index) => (
              <div
                key={module.id || index}
                className="flex items-center gap-4 rounded-lg border border-gray-100 p-4"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-700">
                  {index + 1}
                </span>
                <span className="font-medium">{module.name || `Module ${index + 1}`}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-lg bg-gray-50 p-4 text-center text-gray-500">
            No modules available yet.
          </div>
        )}
      </div>

      {/* Prerequisites */}
      {course.prerequisites && course.prerequisites.length > 0 && (
        <div className="mt-8 rounded-xl border border-gray-200 p-6">
          <h2 className="mb-4 text-xl font-semibold">Prerequisites</h2>
          <ul className="list-disc ps-6 text-gray-600">
            {course.prerequisites.map((prereq, index) => (
              <li key={index}>{prereq}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Actions - Will be replaced with client component for enrollment */}
      <div className="mt-8 flex gap-4">
        <button
          className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          disabled
        >
          Enroll in Course
        </button>
        <Link
          href="/courses/"
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
        >
          Back to Courses
        </Link>
      </div>
    </main>
  )
}
