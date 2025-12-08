import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  fetchUniversity,
  fetchUniversityFaculties,
  fetchAllUniversityIds,
} from '@/lib/api/knowledge-base'

interface FacultiesPageProps {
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
 * University Faculties Page (SSG)
 * Displays all faculties for a university
 */
export default async function FacultiesPage({ params }: FacultiesPageProps) {
  const { id } = await params

  // Handle placeholder route
  if (id === 'placeholder') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="mb-4 text-3xl font-bold">Faculties</h1>
        <p className="text-gray-600">
          Faculty data will be available when the API is configured.
        </p>
      </main>
    )
  }

  const [university, faculties] = await Promise.all([
    fetchUniversity(id),
    fetchUniversityFaculties(id),
  ])

  if (!university) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <Link
          href={`/universities/${id}/`}
          className="text-primary-600 hover:underline"
        >
          &larr; Back to {university.name}
        </Link>
      </div>

      <h1 className="mb-2 text-3xl font-bold text-gray-900">
        Faculties at {university.name}
      </h1>

      {faculties.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {faculties.map((faculty) => (
            <div
              key={faculty.id}
              className="rounded-lg border border-gray-200 p-6"
            >
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                {faculty.name}
              </h3>
              <Link
                href={`/courses/?facultyId=${faculty.id}`}
                className="text-sm text-primary-600 hover:underline"
              >
                View Courses
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-gray-600">
          No faculties found for this university.
        </p>
      )}
    </main>
  )
}
