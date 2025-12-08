import { type HTMLAttributes, forwardRef } from 'react'

type LoadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface LoadingProps extends HTMLAttributes<HTMLDivElement> {
  /** Size of the spinner */
  size?: LoadingSize
  /** Loading message to display */
  message?: string
  /** Show message below spinner */
  showMessage?: boolean
}

const sizeStyles: Record<LoadingSize, { spinner: string; text: string }> = {
  xs: { spinner: 'h-4 w-4 border-2', text: 'text-xs' },
  sm: { spinner: 'h-6 w-6 border-2', text: 'text-sm' },
  md: { spinner: 'h-8 w-8 border-2', text: 'text-sm' },
  lg: { spinner: 'h-12 w-12 border-3', text: 'text-base' },
  xl: { spinner: 'h-16 w-16 border-4', text: 'text-lg' },
}

/**
 * Base Loading Spinner Component
 */
export const Loading = forwardRef<HTMLDivElement, LoadingProps>(function Loading(
  { size = 'md', message = 'Loading...', showMessage = true, className = '', ...props },
  ref
) {
  const { spinner, text } = sizeStyles[size]

  return (
    <div ref={ref} className={`flex flex-col items-center gap-3 ${className}`} {...props}>
      <div
        className={`animate-spin rounded-full border-primary-500 border-t-transparent ${spinner}`}
        role="status"
        aria-label={message}
      />
      {showMessage && message && (
        <p className={`text-gray-500 ${text}`}>{message}</p>
      )}
    </div>
  )
})

/**
 * Spinner-only component without message
 */
export function SpinnerOnly({ size = 'md', className = '' }: { size?: LoadingSize; className?: string }) {
  const { spinner } = sizeStyles[size]

  return (
    <div
      className={`animate-spin rounded-full border-primary-500 border-t-transparent ${spinner} ${className}`}
      role="status"
      aria-label="Loading"
    />
  )
}

/**
 * Inline loading indicator for use in buttons and small spaces
 */
export function InlineLoading({
  message = 'Loading...',
  className = '',
}: {
  message?: string
  className?: string
}) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <SpinnerOnly size="xs" />
      <span className="text-sm text-gray-500">{message}</span>
    </div>
  )
}

/**
 * Section loading for data fetching within components
 */
export function SectionLoading({
  message = 'Loading...',
  className = '',
}: {
  message?: string
  className?: string
}) {
  return (
    <div className={`flex min-h-[200px] items-center justify-center ${className}`}>
      <Loading size="lg" message={message} />
    </div>
  )
}

/**
 * Page loading for Suspense fallbacks and full-page loading
 */
export function PageLoading({
  message = 'Loading...',
  className = '',
}: {
  message?: string
  className?: string
}) {
  return (
    <div className={`flex min-h-screen items-center justify-center ${className}`}>
      <Loading size="xl" message={message} />
    </div>
  )
}

/**
 * Fullscreen loading overlay for blocking operations
 */
export function FullscreenLoading({
  message = 'Please wait...',
  className = '',
}: {
  message?: string
  className?: string
}) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm ${className}`}
    >
      <Loading size="xl" message={message} />
    </div>
  )
}
