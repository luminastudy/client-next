'use client'

import { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useAuth } from 'react-oidc-context'
import type { RootState } from '@/lib/store'
import { setUser, setLoading, setError, clear, type User } from '@/lib/store/slices/userSlice'

const AUTH_SERVICE_URL = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || ''

interface UserResponse {
  id: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  createdAt: string
  updatedAt: string
}

/**
 * Hook to fetch and manage current user data from the user service
 * Integrates with OIDC authentication and Redux store
 */
export function useCurrentUser() {
  const dispatch = useDispatch()
  const auth = useAuth()
  const isAuthenticated = auth.isAuthenticated
  const user = useSelector((state: RootState) => state.user?.data as User | null)
  const isLoading = useSelector((state: RootState) => state.user?.isLoading as boolean)
  const error = useSelector((state: RootState) => state.user?.error as string | null)
  const [localError, setLocalError] = useState<Error | null>(null)

  const fetchCurrentUser = useCallback(async () => {
    if (!isAuthenticated) {
      dispatch(clear())
      return
    }

    if (!auth.user) {
      console.warn('[useCurrentUser] No OIDC user available')
      dispatch(clear())
      return
    }

    if (!AUTH_SERVICE_URL) {
      console.warn('[useCurrentUser] AUTH_SERVICE_URL not configured')
      return
    }

    dispatch(setLoading(true))
    setLocalError(null)

    try {
      const token = auth.user.access_token
      const response = await fetch(`${AUTH_SERVICE_URL}/api/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        if (response.status === 404) {
          console.warn(
            '[useCurrentUser] User profile not found in auth-service, but OIDC authentication is still valid'
          )
          dispatch(clear())
          return
        }
        throw new Error(`Failed to fetch user: ${response.statusText}`)
      }

      const userData: UserResponse = await response.json()
      const mappedUser: User = {
        id: userData.id,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        createdAt: userData.createdAt,
        updatedAt: userData.updatedAt,
      }
      dispatch(setUser(mappedUser))
    } catch (err) {
      console.error('[useCurrentUser] Failed to fetch user profile:', err)
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      dispatch(setError(errorMessage))
      setLocalError(err instanceof Error ? err : new Error(errorMessage))
      // User-service failures should NOT clear OIDC authentication
      // Only clear the user profile data, not the authentication state
      dispatch(clear())
    }
  }, [isAuthenticated, auth.user, dispatch])

  // Auto-fetch user when authenticated
  useEffect(() => {
    if (isAuthenticated && !user && !isLoading) {
      fetchCurrentUser()
    }
  }, [isAuthenticated, user, isLoading, fetchCurrentUser])

  return {
    user,
    loading: isLoading,
    error: localError || (error ? new Error(error) : null),
    refetchUser: fetchCurrentUser,
    isAuthenticated,
  }
}
