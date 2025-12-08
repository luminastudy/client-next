import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  fetchUniversity,
  fetchAllUniversityIds,
} from '@/lib/api/knowledge-base'

interface UniversityPageProps {
  params: Promise<{ id: string }>
}

/**
 * Generate static params for all universities
 */
export async function generateStaticParams() {
  const universityIds = await fetchAllUniversityIds()

  if (universityIds.length === 0) {
    // Return placeholder for build when API is not available
    return [{ id: 'placeholder' }]
  }

  return universityIds.map((id) => ({ id }))
}

// Disable dynamic params for static export
export const dynamicParams = false

/**
 * University Page (SSG)
 * Displays university details, degrees, and courses
 */
export default async function UniversityPage({ params }: UniversityPageProps) {
  const { id } = await params

  // Handle placeholder route
  if (id === 'placeholder') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="mb-4 text-3xl font-bold">University</h1>
        <p className="text-gray-600">
          University data will be available when the API is configured.
        </p>
      </main>
    )
  }

  const university = await fetchUniversity(id)

  if (!university) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/universities/"
          className="text-primary-600 hover:underline"
        >
          &larr; Back to Universities
        </Link>
      </div>

      <h1 className="mb-4 text-3xl font-bold text-gray-900">
        {university.name}
      </h1>

      {university.description && (
        <p className="mb-8 text-gray-600">{university.description}</p>
      )}

      {university.faculties && university.faculties.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 text-2xl font-semibold">Faculties</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {university.faculties.map((faculty) => (
              <Link
                key={faculty.id}
                href={`/universities/${id}/faculties/`}
                className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-primary-500"
              >
                <h3 className="font-medium text-gray-900">{faculty.name}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Courses</h2>
        <p className="text-gray-600">
          View all courses offered by this university.
        </p>
        <Link
          href={`/courses/?universityId=${id}`}
          className="mt-4 inline-block rounded-lg bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700"
        >
          Browse Courses
        </Link>
      </section>
    </main>
  )
}
