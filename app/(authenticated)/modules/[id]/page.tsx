import { ModuleContent } from './ModuleContent'

interface ModulePageProps {
  params: Promise<{ id: string }>
}

/**
 * Generate static params for modules
 * Returns placeholder since modules are dynamic and require authentication
 */
export function generateStaticParams() {
  return [{ id: 'placeholder' }]
}

// Disable dynamic params for static export
export const dynamicParams = false

/**
 * Module Page (Server Component wrapper)
 * Passes params to client component for rendering
 */
export default async function ModulePage({ params }: ModulePageProps) {
  const { id } = await params

  return <ModuleContent moduleId={id} />
}
