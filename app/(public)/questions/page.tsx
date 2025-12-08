'use client'

import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { useGetQuestionsQuery } from '@/lib/store/api/knowledgeBaseApi'
import { SearchInput, SectionLoading, LoadMoreButton } from '@/components/ui'

/**
 * Questions Page (CSR)
 * Lists all questions with filtering and pagination
 * Uses RTK Query for data fetching
 */
export default function QuestionsPage() {
  const [isMounted, setIsMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  // Only mount after hydration to avoid SSG issues with Redux
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Render skeleton during SSG/SSR
  if (!isMounted) {
    return <QuestionsPageSkeleton />
  }

  return <QuestionsPageContent
    searchQuery={searchQuery}
    setSearchQuery={setSearchQuery}
    page={page}
    setPage={setPage}
    pageSize={pageSize}
  />
}

function QuestionsPageSkeleton() {
  const { t } = useTranslation()

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold text-gray-900">
        {t('questions', { defaultValue: 'Questions' })}
      </h1>
      <div className="mb-8">
        <div className="h-12 w-full rounded-lg bg-gray-100 animate-pulse" />
      </div>
      <SectionLoading message={t('loadingQuestions', { defaultValue: 'Loading questions...' })} />
    </main>
  )
}

interface QuestionsPageContentProps {
  searchQuery: string
  setSearchQuery: (query: string) => void
  page: number
  setPage: (page: number | ((p: number) => number)) => void
  pageSize: number
}

function QuestionsPageContent({
  searchQuery,
  setSearchQuery,
  page,
  setPage,
  pageSize,
}: QuestionsPageContentProps) {
  const { t } = useTranslation()

  const { data, isLoading, isFetching, error } = useGetQuestionsQuery({
    page,
    pageSize,
  })

  // Client-side filter for search
  const filteredQuestions = useMemo(() => {
    if (!data?.data) return []
    if (!searchQuery.trim()) return data.data

    const query = searchQuery.toLowerCase()
    return data.data.filter(
      (q) =>
        q.title.toLowerCase().includes(query) ||
        q.content.toLowerCase().includes(query)
    )
  }, [data?.data, searchQuery])

  const hasMore = data ? page * pageSize < data.total : false

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-4xl font-bold text-gray-900">
        {t('questions', { defaultValue: 'Questions' })}
      </h1>

      {/* Search */}
      <div className="mb-8">
        <SearchInput
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery('')}
          placeholder={t('searchQuestions', { defaultValue: 'Search questions...' })}
          fullWidth
          size="lg"
        />
      </div>

      {/* Error state */}
      {error && (
        <div className="mb-8 rounded-lg bg-red-50 p-4 text-red-700">
          {t('questionsLoadError', { defaultValue: 'Failed to load questions. Please try again.' })}
        </div>
      )}

      {/* Loading state */}
      {isLoading && <SectionLoading message={t('loadingQuestions', { defaultValue: 'Loading questions...' })} />}

      {/* Questions list */}
      {!isLoading && filteredQuestions.length > 0 && (
        <div className="space-y-4">
          {filteredQuestions.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && filteredQuestions.length === 0 && !error && (
        <div className="rounded-lg border border-gray-200 p-8 text-center">
          {searchQuery ? (
            <>
              <p className="mb-4 text-gray-600">
                {t('noQuestionsFound', { defaultValue: 'No questions match your search.' })}
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-sm font-medium text-primary-600 hover:underline"
              >
                {t('clearSearch', { defaultValue: 'Clear search' })}
              </button>
            </>
          ) : (
            <>
              <p className="mb-4 text-gray-600">
                {t('noQuestionsAvailable', { defaultValue: 'No questions available yet.' })}
              </p>
              <Link
                href="/courses/"
                className="inline-block rounded-lg bg-primary-600 px-6 py-2 font-medium text-white hover:bg-primary-700"
              >
                {t('browseCourses', { defaultValue: 'Browse Courses' })}
              </Link>
            </>
          )}
        </div>
      )}

      {/* Load more */}
      {!isLoading && hasMore && !searchQuery && (
        <div className="mt-8 text-center">
          <LoadMoreButton
            onClick={() => setPage((p) => p + 1)}
            loading={isFetching}
            hasMore={hasMore}
          >
            {t('loadMore', { defaultValue: 'Load More' })}
          </LoadMoreButton>
        </div>
      )}
    </main>
  )
}

interface QuestionCardProps {
  question: {
    id: string
    title: string
    content: string
    type: string
    courseId?: string
  }
}

function QuestionCard({ question }: QuestionCardProps) {
  const { t } = useTranslation()

  return (
    <Link
      href={`/questions/${question.id}/`}
      className="group block rounded-lg border border-gray-200 p-6 transition-shadow hover:shadow-md"
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700">
          {question.type}
        </span>
      </div>
      <h2 className="mb-2 text-lg font-semibold group-hover:text-primary-600">
        {question.title}
      </h2>
      <p className="line-clamp-2 text-sm text-gray-600">{question.content}</p>
      <div className="mt-3">
        <span className="text-sm font-medium text-primary-600 group-hover:underline">
          {t('viewQuestion', { defaultValue: 'View Question' })} →
        </span>
      </div>
    </Link>
  )
}
