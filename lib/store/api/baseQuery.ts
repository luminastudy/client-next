import { fetchBaseQuery, type FetchArgs, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn } from '@reduxjs/toolkit/query'

/**
 * Get the access token from OIDC session storage
 * The token is stored by react-oidc-context in sessionStorage
 */
function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null

  // OIDC stores user data with key: `oidc.user:{authority}:{client_id}`
  const keycloakUrl = process.env.NEXT_PUBLIC_KEYCLOAK_URL || ''
  const keycloakRealm = process.env.NEXT_PUBLIC_KEYCLOAK_REALM || ''
  const keycloakClientId = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || ''

  const authority = `${keycloakUrl}/realms/${keycloakRealm}`
  const storageKey = `oidc.user:${authority}:${keycloakClientId}`

  try {
    const userData = sessionStorage.getItem(storageKey)
    if (!userData) return null

    const user = JSON.parse(userData)
    return user?.access_token || null
  } catch {
    return null
  }
}

/**
 * Create a base query for authenticated API requests
 * Automatically injects the Authorization header with the OIDC access token
 */
export function createAuthBaseQuery(
  baseUrl: string
): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> {
  const baseQuery = fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      const token = getAccessToken()
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      return headers
    },
  })

  return async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions)

    // Log auth errors in development
    if (
      result.error &&
      result.error.status === 401 &&
      process.env.NODE_ENV === 'development'
    ) {
      console.warn('[RTK Query] Unauthorized request - token may be expired')
    }

    return result
  }
}

/**
 * Create a base query for public API requests (no auth required)
 */
export function createPublicBaseQuery(
  baseUrl: string
): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> {
  return fetchBaseQuery({ baseUrl })
}

/**
 * Service URLs from environment
 */
export const serviceUrls = {
  knowledgeBase: process.env.NEXT_PUBLIC_KNOWLEDGE_BASE_URL || '',
  authService: process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || '',
  userService: process.env.NEXT_PUBLIC_USER_SERVICE_URL || '',
  feedbackService: process.env.NEXT_PUBLIC_FEEDBACK_SERVICE_URL || '',
  coursesService: process.env.NEXT_PUBLIC_COURSES_SERVICE_URL || '',
}
