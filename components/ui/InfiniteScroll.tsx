'use client'

import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { SectionLoading } from './Loading'

interface InfiniteScrollProps {
  /** Children to render */
  children: ReactNode
  /** Called when bottom is reached and more content should be loaded */
  onLoadMore: () => void
  /** Whether more content is available */
  hasMore: boolean
  /** Whether content is currently loading */
  loading: boolean
  /** Loading message */
  loadingMessage?: string
  /** Threshold in pixels before bottom to trigger load */
  threshold?: number
  /** Custom className for container */
  className?: string
  /** End of list message */
  endMessage?: ReactNode
}

/**
 * Infinite scroll container component
 * Triggers onLoadMore when scrolled near the bottom
 */
export function InfiniteScroll({
  children,
  onLoadMore,
  hasMore,
  loading,
  loadingMessage = 'Loading more...',
  threshold = 200,
  className = '',
  endMessage,
}: InfiniteScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const handleScroll = useCallback(() => {
    if (loading || !hasMore) return

    const container = containerRef.current
    if (!container) return

    const { scrollTop, scrollHeight, clientHeight } = container
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight

    if (distanceFromBottom < threshold) {
      onLoadMore()
    }
  }, [loading, hasMore, threshold, onLoadMore])

  // Set up scroll listener
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Use IntersectionObserver as alternative trigger
  useEffect(() => {
    const loadMoreElement = loadMoreRef.current
    if (!loadMoreElement || loading || !hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasMore && !loading) {
          onLoadMore()
        }
      },
      { rootMargin: `${threshold}px` }
    )

    observer.observe(loadMoreElement)
    return () => observer.disconnect()
  }, [hasMore, loading, threshold, onLoadMore])

  return (
    <div ref={containerRef} className={`overflow-auto ${className}`}>
      {children}

      {/* Loading indicator */}
      {loading && (
        <div className="py-8">
          <SectionLoading message={loadingMessage} />
        </div>
      )}

      {/* Load more trigger element */}
      {!loading && hasMore && (
        <div ref={loadMoreRef} className="h-1" aria-hidden="true" />
      )}

      {/* End message */}
      {!hasMore && !loading && endMessage && (
        <div className="py-8 text-center text-gray-500">{endMessage}</div>
      )}
    </div>
  )
}

/**
 * Simple "Load More" button component as alternative to infinite scroll
 */
export function LoadMoreButton({
  onClick,
  loading,
  hasMore,
  children = 'Load More',
  className = '',
}: {
  onClick: () => void
  loading: boolean
  hasMore: boolean
  children?: ReactNode
  className?: string
}) {
  if (!hasMore) return null

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`
        mx-auto block rounded-lg border border-gray-300 px-6 py-2
        text-sm font-medium text-gray-700
        transition-colors
        hover:bg-gray-50
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}
