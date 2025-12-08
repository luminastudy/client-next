'use client'

import { useAuth } from 'react-oidc-context'
import { useEffect, useState } from 'react'

/**
 * Settings Page (CSR)
 * User account and application settings
 * Requires authentication
 */
export default function SettingsPage() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Don't render auth-dependent content during SSG
  if (!isMounted) {
    return <SettingsPageSkeleton />
  }

  return <SettingsPageContent />
}

function SettingsPageSkeleton() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">Settings</h1>
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
      <div className="animate-pulse">
        <div className="mb-8 rounded-xl border border-gray-200 p-6">
          <div className="h-6 w-24 bg-gray-200 rounded mb-4" />
          <div className="space-y-4">
            <div className="h-4 w-48 bg-gray-200 rounded" />
            <div className="h-4 w-32 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    </main>
  )
}

function SettingsPageContent() {
  const auth = useAuth()
  const user = auth.user

  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">Settings</h1>
        <p className="text-lg text-gray-600">Manage your account and preferences.</p>
      </div>

      {/* Profile Section */}
      <section className="mb-8 rounded-xl border border-gray-200 p-6">
        <h2 className="mb-4 text-xl font-semibold">Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <p className="mt-1 text-gray-900">
              {user?.profile?.preferred_username || 'Not set'}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="mt-1 text-gray-900">{user?.profile?.email || 'Not set'}</p>
          </div>
        </div>
      </section>

      {/* Preferences Section */}
      <section className="mb-8 rounded-xl border border-gray-200 p-6">
        <h2 className="mb-4 text-xl font-semibold">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Language</p>
              <p className="text-sm text-gray-500">Select your preferred language</p>
            </div>
            <select className="rounded-lg border border-gray-300 px-3 py-2">
              <option value="en">English</option>
              <option value="he">עברית</option>
              <option value="es">Español</option>
            </select>
          </div>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h2 className="mb-4 text-xl font-semibold text-red-700">Danger Zone</h2>
        <p className="mb-4 text-sm text-gray-600">
          Irreversible and destructive actions.
        </p>
        <button
          onClick={() => auth.signoutRedirect()}
          className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
        >
          Sign Out
        </button>
      </section>
    </main>
  )
}
