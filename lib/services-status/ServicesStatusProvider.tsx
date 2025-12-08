'use client'

import { createContext, useContext, type ReactNode } from 'react'

interface ServiceStatus {
  isHealthy: boolean
  lastChecked: Date | null
}

interface ServicesStatusContextType {
  services: Record<string, ServiceStatus>
  checkService: (serviceName: string) => Promise<boolean>
}

const ServicesStatusContext = createContext<ServicesStatusContextType | null>(null)

interface ServicesStatusProviderProps {
  children: ReactNode
}

/**
 * Services Status Provider
 * Provides health check status for backend services
 * This is a simplified version - will be expanded during full migration
 */
export function ServicesStatusProvider({ children }: ServicesStatusProviderProps) {
  const value: ServicesStatusContextType = {
    services: {},
    checkService: async () => true,
  }

  return (
    <ServicesStatusContext.Provider value={value}>
      {children}
    </ServicesStatusContext.Provider>
  )
}

export function useServicesStatus() {
  const context = useContext(ServicesStatusContext)
  if (!context) {
    throw new Error('useServicesStatus must be used within ServicesStatusProvider')
  }
  return context
}
