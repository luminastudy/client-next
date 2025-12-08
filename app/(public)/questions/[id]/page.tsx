import { notFound } from 'next/navigation'
import Link from 'next/link'
import { fetchQuestion, fetchAllQuestionIds } from '@/lib/api/knowledge-base'

interface QuestionPageProps {
  params: Promise<{ id: string }>
}

/**
 * Generate static params for all questions
 */
export async function generateStaticParams() {
  const questionIds = await fetchAllQuestionIds()

  if (questionIds.length === 0) {
    // Return placeholder for build when API is not available
    return [{ id: 'placeholder' }]
  }

  return questionIds.map((id) => ({ id }))
}

// Disable dynamic params for static export
export const dynamicParams = false

/**
 * Question Page (SSG)
 * Displays a single question with its details
 */
export default async function QuestionPage({ params }: QuestionPageProps) {
  const { id } = await params

  // Handle placeholder route
  if (id === 'placeholder') {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="mb-4 text-3xl font-bold">Question</h1>
        <p className="text-gray-600">
          Question data will be available when the API is configured.
        </p>
      </main>
    )
  }

  const question = await fetchQuestion(id)

  if (!question) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6">
        <Link href="/questions/" className="text-primary-600 hover:underline">
          &larr; Back to Questions
        </Link>
      </div>

      <article className="rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">
          {question.title}
        </h1>

        <div className="prose max-w-none">
          <p className="text-gray-700">{question.content}</p>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            Posted on {new Date(question.createdAt).toLocaleDateString()}
          </p>
        </div>
      </article>
    </main>
  )
}
