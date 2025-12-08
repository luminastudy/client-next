'use client'

import { Theme } from '@radix-ui/themes'
import { OpenFeatureProvider } from '@openfeature/react-sdk'
import { useEffect, useState, type ReactNode } from 'react'
import { Provider as ReduxProvider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import { AuthProvider } from '@/lib/auth/auth-provider'
import { makeStore, persistor } from '@/lib/store'
import { ServicesStatusProvider } from '@/lib/services-status/ServicesStatusProvider'
import { I18nProvider } from '@/lib/i18n'
import { DocumentLanguageUpdater } from '@/components/DocumentLanguageUpdater'

// Lazy initialize store to avoid SSR issues
const store = makeStore()

interface ProvidersProps {
  children: ReactNode
}

/**
 * Client-side providers wrapper
 * Matches the provider hierarchy from the original Vite app (src/app.tsx):
 * - OpenFeatureProvider (feature flags)
 * - Theme (Radix UI)
 * - AuthProvider (OIDC - client-only)
 * - ServicesStatusProvider
 * - Redux Provider + PersistGate
 */
export function Providers({ children }: ProvidersProps) {
  // Handle client-side hydration
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // During SSR and initial load, render without client-only providers
  if (!mounted) {
    return (
      <Theme appearance="light">
        <div className="min-h-screen">{children}</div>
      </Theme>
    )
  }

  return (
    <OpenFeatureProvider>
      <I18nProvider>
        <DocumentLanguageUpdater />
        <Theme appearance="light">
          <AuthProvider>
            <ServicesStatusProvider>
              <ReduxProvider store={store}>
                <PersistGate loading={<LoadingFallback />} persistor={persistor}>
                  {children}
                </PersistGate>
              </ReduxProvider>
            </ServicesStatusProvider>
          </AuthProvider>
        </Theme>
      </I18nProvider>
    </OpenFeatureProvider>
  )
}

function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
    </div>
  )
}
