'use client'

import { useAuth } from 'react-oidc-context'
import { type ReactNode, useEffect, useState } from 'react'
import Link from 'next/link'

interface AuthenticatedLayoutProps {
  children: ReactNode
}

/**
 * Authenticated Pages Layout (CSR)
 * Wraps all pages that require authentication
 * Redirects to login if user is not authenticated
 */
export default function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // During SSG, render a shell without auth context
  if (!isMounted) {
    return <AuthenticatedLayoutSkeleton>{children}</AuthenticatedLayoutSkeleton>
  }

  return <AuthenticatedLayoutContent>{children}</AuthenticatedLayoutContent>
}

function AuthenticatedLayoutSkeleton({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-xl font-bold text-primary-600">
            Lumina
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Loading...</span>
          </div>
        </div>
      </nav>
      {children}
    </div>
  )
}

function AuthenticatedLayoutContent({ children }: { children: ReactNode }) {
  const auth = useAuth()

  useEffect(() => {
    // Store the current URL for redirect after login
    if (!auth.isLoading && !auth.isAuthenticated) {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('auth_return_url', window.location.pathname)
      }
    }
  }, [auth.isLoading, auth.isAuthenticated])

  // Show loading state while checking authentication
  if (auth.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
          <p className="text-sm text-gray-500">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // Show login prompt if not authenticated
  if (!auth.isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="max-w-md text-center">
          <h1 className="mb-4 text-2xl font-semibold">Authentication Required</h1>
          <p className="mb-8 text-gray-600">
            Please sign in to access this page.
          </p>
          <button
            onClick={() => auth.signinRedirect()}
            className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            Sign In
          </button>
        </div>
      </div>
    )
  }

  // User is authenticated, render children
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-xl font-bold text-primary-600">
            Lumina
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/my-courses/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              My Courses
            </Link>
            <Link
              href="/my-journey/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              My Journey
            </Link>
            <Link
              href="/settings/"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              Settings
            </Link>
            <button
              onClick={() => auth.signoutRedirect()}
              className="text-sm font-medium text-red-600 hover:text-red-700"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      {children}
    </div>
  )
}
