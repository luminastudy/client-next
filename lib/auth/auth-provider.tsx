'use client'

import { AuthProvider as OIDCAuthProvider, type AuthProviderProps } from 'react-oidc-context'
import { type ReactNode, useEffect, useState } from 'react'

/**
 * Get OIDC configuration for Keycloak
 * Must be called client-side only due to window.location usage
 */
function getOidcConfig(): AuthProviderProps {
  const keycloakUrl = process.env.NEXT_PUBLIC_KEYCLOAK_URL || ''
  const keycloakRealm = process.env.NEXT_PUBLIC_KEYCLOAK_REALM || ''
  const keycloakClientId = process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID || ''
  const isDevelopment = process.env.NODE_ENV === 'development'

  const origin = typeof window !== 'undefined' ? window.location.origin : ''

  return {
    authority: `${keycloakUrl}/realms/${keycloakRealm}`,
    client_id: keycloakClientId,
    redirect_uri: origin,
    post_logout_redirect_uri: origin,

    // Use Authorization Code Flow with PKCE
    response_type: 'code',
    scope: 'openid',

    // Silent renew for session persistence
    automaticSilentRenew: true,
    silent_redirect_uri: `${origin}/silent-renew.html`,

    // Load user info after authentication
    loadUserInfo: true,

    // Callbacks
    onSigninCallback: (user) => {
      if (isDevelopment && user) {
        const username = user.profile?.preferred_username || user.profile?.email || null
        console.log('[OIDC] Sign-in callback completed', {
          username,
          hasAccessToken: !!user.access_token,
        })
      }

      // Restore return URL after login
      const returnUrl = sessionStorage.getItem('auth_return_url')
      if (returnUrl) {
        sessionStorage.removeItem('auth_return_url')
        window.history.replaceState({}, document.title, returnUrl)
      } else {
        // Clean up query params from URL
        window.history.replaceState({}, document.title, window.location.pathname)
      }
    },

    onRemoveUser: () => {
      if (isDevelopment) {
        console.log('[OIDC] User removed from storage')
      }
    },

    // Pre-configured metadata for performance
    metadata: {
      issuer: `${keycloakUrl}/realms/${keycloakRealm}`,
      authorization_endpoint: `${keycloakUrl}/realms/${keycloakRealm}/protocol/openid-connect/auth`,
      token_endpoint: `${keycloakUrl}/realms/${keycloakRealm}/protocol/openid-connect/token`,
      userinfo_endpoint: `${keycloakUrl}/realms/${keycloakRealm}/protocol/openid-connect/userinfo`,
      end_session_endpoint: `${keycloakUrl}/realms/${keycloakRealm}/protocol/openid-connect/logout`,
      jwks_uri: `${keycloakUrl}/realms/${keycloakRealm}/protocol/openid-connect/certs`,
    },
  }
}

interface AuthProviderWrapperProps {
  children: ReactNode
}

/**
 * Client-only Auth Provider wrapper
 * Handles SSG compatibility by only rendering the auth provider on the client
 */
export function AuthProvider({ children }: AuthProviderWrapperProps) {
  const [mounted, setMounted] = useState(false)
  const [config, setConfig] = useState<AuthProviderProps | null>(null)

  useEffect(() => {
    // Only initialize OIDC config on client
    setConfig(getOidcConfig())
    setMounted(true)
  }, [])

  // During SSR/SSG, render children without auth context
  if (!mounted || !config) {
    return <>{children}</>
  }

  return <OIDCAuthProvider {...config}>{children}</OIDCAuthProvider>
}
