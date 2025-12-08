'use client'

import { useAuth } from 'react-oidc-context'
import { useEffect, useState } from 'react'

/**
 * My Journey Page (CSR)
 * Shows user's learning progress and achievements
 * Requires authentication
 */
export default function MyJourneyPage() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render auth-dependent content during SSG
  if (!isMounted) {
    return <MyJourneyPageSkeleton />
  }

  return <MyJourneyPageContent />
}

function MyJourneyPageSkeleton() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">My Learning Journey</h1>
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
      <div className="animate-pulse">
        <div className="mb-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 p-6 h-24" />
          <div className="rounded-xl border border-gray-200 p-6 h-24" />
          <div className="rounded-xl border border-gray-200 p-6 h-24" />
        </div>
      </div>
    </main>
  )
}

function MyJourneyPageContent() {
  const auth = useAuth()
  const user = auth.user

  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">My Learning Journey</h1>
        <p className="text-lg text-gray-600">
          Track your progress, {user?.profile?.preferred_username || 'learner'}.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="mb-8 grid gap-6 sm:grid-cols-3">
        <StatCard title="Courses Completed" value="0" />
        <StatCard title="Hours Studied" value="0" />
        <StatCard title="Achievements" value="0" />
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl border border-gray-200 p-6">
        <h2 className="mb-4 text-xl font-semibold">Recent Activity</h2>
        <p className="text-gray-500">
          Your recent learning activity will appear here.
        </p>
      </div>
    </main>
  )
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-6 text-center">
      <p className="text-3xl font-bold text-primary-600">{value}</p>
      <p className="mt-1 text-sm text-gray-500">{title}</p>
    </div>
  )
}
