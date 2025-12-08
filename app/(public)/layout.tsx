import type { ReactNode } from 'react'
import { PublicHeader } from '@/components/layout/PublicHeader'
import { PublicFooter } from '@/components/layout/PublicFooter'

interface PublicLayoutProps {
  children: ReactNode
}

/**
 * Public Pages Layout
 * Wraps all SSG pages (courses, universities, info pages)
 * Includes navigation header with language switcher and footer
 */
export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  )
}
