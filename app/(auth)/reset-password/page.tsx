'use client'

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'

type ResetStep = 'request' | 'verify' | 'success'

/**
 * Reset Password Page (CSR)
 * Multi-step password reset flow
 */
export default function ResetPasswordPage() {
  const { t } = useTranslation()
  const [isMounted, setIsMounted] = useState(false)
  const [step, setStep] = useState<ResetStep>('request')
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return <ResetPasswordSkeleton />
  }

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    // Placeholder - will be implemented with actual API
    setTimeout(() => {
      setIsLoading(false)
      setStep('verify')
    }, 1000)
  }

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    // Placeholder - will be implemented with actual API
    setTimeout(() => {
      setIsLoading(false)
      setStep('success')
    }, 1000)
  }

  if (step === 'success') {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-8 w-8 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-gray-900">
              {t('resetPassword.success.title', {
                defaultValue: 'Password Reset Successful',
              })}
            </h1>
            <p className="mb-6 text-gray-600">
              {t('resetPassword.success.message', {
                defaultValue:
                  'Your password has been successfully reset. You can now sign in with your new password.',
              })}
            </p>
            <Link
              href="/"
              className="inline-block rounded-lg bg-primary-600 px-6 py-2 font-medium text-white hover:bg-primary-700"
            >
              {t('goToHome', { defaultValue: 'Go to Home' })}
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (step === 'verify') {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            {t('resetPassword.verify.title', {
              defaultValue: 'Verify Your Email',
            })}
          </h1>
          <p className="mb-6 text-gray-600">
            {t('resetPassword.verify.message', {
              defaultValue: `We've sent a verification code to ${email}. Enter it below along with your new password.`,
            })}
          </p>

          <form onSubmit={handleVerifySubmit} className="space-y-4">
            <div>
              <label
                htmlFor="otp"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                {t('resetPassword.otp', { defaultValue: 'Verification Code' })}
              </label>
              <input
                type="text"
                id="otp"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="000000"
              />
            </div>

            <div>
              <label
                htmlFor="newPassword"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                {t('resetPassword.newPassword', {
                  defaultValue: 'New Password',
                })}
              </label>
              <input
                type="password"
                id="newPassword"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                {t('resetPassword.confirmPassword', {
                  defaultValue: 'Confirm Password',
                })}
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700 disabled:opacity-50"
            >
              {isLoading
                ? t('resetPassword.verifying', { defaultValue: 'Verifying...' })
                : t('resetPassword.resetPassword', {
                    defaultValue: 'Reset Password',
                  })}
            </button>
          </form>

          <button
            onClick={() => setStep('request')}
            className="mt-4 w-full text-center text-sm text-primary-600 hover:underline"
          >
            {t('resetPassword.startOver', { defaultValue: 'Start over' })}
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          {t('resetPassword.title', { defaultValue: 'Reset Password' })}
        </h1>
        <p className="mb-6 text-gray-600">
          {t('resetPassword.description', {
            defaultValue:
              "Enter your email address and we'll send you a verification code to reset your password.",
          })}
        </p>

        <form onSubmit={handleRequestSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              {t('resetPassword.email', { defaultValue: 'Email Address' })}
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              placeholder="you@example.com"
              required
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-primary-600 px-4 py-2 font-medium text-white hover:bg-primary-700 disabled:opacity-50"
          >
            {isLoading
              ? t('resetPassword.sending', { defaultValue: 'Sending...' })
              : t('resetPassword.sendCode', {
                  defaultValue: 'Send Verification Code',
                })}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-primary-600 hover:underline">
            {t('backToHome', { defaultValue: 'Back to Home' })}
          </Link>
        </div>
      </div>
    </main>
  )
}

function ResetPasswordSkeleton() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <div className="animate-pulse">
          <div className="mb-2 h-8 w-48 rounded bg-gray-200" />
          <div className="mb-6 h-4 w-full rounded bg-gray-200" />
          <div className="mb-4 h-10 w-full rounded bg-gray-200" />
          <div className="h-10 w-full rounded bg-gray-200" />
        </div>
      </div>
    </main>
  )
}
