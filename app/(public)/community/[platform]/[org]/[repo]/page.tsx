import { CommunityCoursePage } from './CommunityCoursePage'

interface PageProps {
  params: Promise<{
    platform: string
    org: string
    repo: string
  }>
}

/**
 * Generate static params for community courses
 * Returns placeholder for static export since community courses
 * are managed dynamically on the client side
 */
export function generateStaticParams() {
  // Return placeholder params for static export
  // Real community courses are loaded client-side from localStorage/Redux
  return [
    {
      platform: 'placeholder',
      org: 'placeholder',
      repo: 'placeholder',
    },
  ]
}

// Disable dynamic params for static export
export const dynamicParams = false

/**
 * Community Course Page (Server Component wrapper)
 * Passes params to client component for rendering
 */
export default async function Page({ params }: PageProps) {
  const { platform, org, repo } = await params

  return <CommunityCoursePage platform={platform} org={org} repo={repo} />
}
