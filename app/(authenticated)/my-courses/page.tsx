'use client'

import { useAuth } from 'react-oidc-context'
import { useEffect, useState } from 'react'
import Link from 'next/link'

/**
 * My Courses Page (CSR)
 * Shows user's enrolled courses
 * Requires authentication
 */
export default function MyCoursesPage() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render auth-dependent content during SSG
  if (!isMounted) {
    return <MyCoursesPageSkeleton />
  }

  return <MyCoursesPageContent />
}

function MyCoursesPageSkeleton() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">My Courses</h1>
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
      <div className="animate-pulse">
        <div className="rounded-xl border border-gray-200 p-8">
          <div className="h-4 w-48 bg-gray-200 rounded" />
        </div>
      </div>
    </main>
  )
}

function MyCoursesPageContent() {
  const auth = useAuth()
  const user = auth.user

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">My Courses</h1>
        <p className="text-lg text-gray-600">
          Welcome back, {user?.profile?.preferred_username || user?.profile?.email || 'Student'}!
          Here are your enrolled courses.
        </p>
      </div>

      {/* Placeholder for enrolled courses - will be connected to RTK Query */}
      <div className="rounded-xl border border-gray-200 p-8 text-center">
        <p className="text-gray-500">
          Your enrolled courses will appear here.
        </p>
        <Link
          href="/courses/"
          className="mt-4 inline-block text-primary-600 hover:underline"
        >
          Browse available courses →
        </Link>
      </div>
    </main>
  )
}
