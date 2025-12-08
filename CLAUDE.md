# CLAUDE.md

This file provides guidance to Claude Code when working with the Lumina Next.js client.

## Project Overview

The client-next is a Next.js 15 application using App Router with Static Site Generation (SSG) for public pages and Client-Side Rendering (CSR) for authenticated pages. It serves as the frontend for the Lumina learning platform.

## CRITICAL REQUIREMENT: MCP Browser Testing

**MANDATORY**: ALL changes to the client application MUST be tested using Playwright MCP browser tools immediately after implementation.

**No exceptions** - Always use `mcp__playwright__browser_*` tools to validate client changes before considering the work complete.

## Development Commands

### Core Commands

- `pnpm dev` - Start development server (port 3000)
- `pnpm build` - Build for production (static export to `out/`)
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking

### Testing Commands

- `pnpm test` - Run unit tests with Vitest
- `pnpm test:watch` - Run tests in watch mode
- `pnpm test:coverage` - Run tests with coverage
- `pnpm test:e2e` - Run Playwright E2E tests

### Storybook Commands

- `pnpm storybook` - Start Storybook dev server (port 6006)
- `pnpm build-storybook` - Build Storybook for production

## Architecture

### Technology Stack

- **Next.js 15** - App Router with static export
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling with PostCSS
- **Redux Toolkit** - State management with persistence
- **i18next** - Internationalization
- **react-oidc-context** - OIDC authentication (client-only)

### Rendering Strategy

| Route Group | Rendering | Purpose |
|-------------|-----------|---------|
| `(public)` | SSG | Public pages, SEO-friendly |
| `(authenticated)` | CSR | Protected pages with auth guard |
| `(auth)` | CSR | Authentication flows |

### State Management

- **Redux Toolkit** for global state
- **RTK Query** for server state
- **Redux Persist** for localStorage persistence
- Local React state for component-specific data

## File Structure

```
app/
├── (public)/           # SSG public pages
│   ├── page.tsx        # Home
│   ├── about/          # About page
│   ├── courses/        # Courses pages
│   └── ...
├── (authenticated)/    # CSR protected pages
│   ├── my-journey/
│   ├── my-courses/
│   └── settings/
├── (auth)/             # Auth flow pages
│   └── reset-password/
├── layout.tsx          # Root layout with providers
├── not-found.tsx       # 404 page
└── providers.tsx       # Client-side providers

components/
├── layout/             # Header, Footer, Navigation
├── ui/                 # Reusable UI components
└── pages/              # Page-specific components

lib/
├── store/              # Redux store configuration
├── auth/               # OIDC configuration
├── i18n/               # Internationalization setup
└── api/                # API utilities
```

## Code Patterns

### Server Components vs Client Components

```typescript
// Server Component (default) - SSG pages
// app/(public)/about/page.tsx
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | Lumina',
}

export default function AboutPage() {
  return <AboutContent />
}

// Client Component - Interactive components
// components/SearchInput.tsx
'use client'

import { useState } from 'react'

export function SearchInput() {
  const [query, setQuery] = useState('')
  // ...
}
```

### Authentication Guard

Protected pages use the `(authenticated)` route group layout:

```typescript
// app/(authenticated)/layout.tsx
'use client'

export default function AuthLayout({ children }) {
  const auth = useAuth()

  if (!auth.isAuthenticated) {
    return <AuthRequired />
  }

  return children
}
```

### Adding New Pages

1. **Public SSG page**: Create in `app/(public)/[route]/page.tsx`
2. **Protected page**: Create in `app/(authenticated)/[route]/page.tsx`
3. Add metadata export for SEO
4. Use 'use client' only for interactive components

## Internationalization

### Supported Languages

- English (`en`) - LTR
- Hebrew (`he`) - RTL
- Spanish (`es`) - LTR

### Translation Usage

```typescript
'use client'

import { useTranslation } from 'react-i18next'

export function MyComponent() {
  const { t } = useTranslation()
  return <h1>{t('welcome.title')}</h1>
}
```

### RTL Support

RTL is automatic based on language selection. Use direction-agnostic Tailwind classes:
- `start`/`end` instead of `left`/`right`
- `ms-*`/`me-*` instead of `ml-*`/`mr-*`

## Testing Strategy

### Unit Tests

- Located alongside source files (`*.test.tsx`, `*.spec.ts`)
- Use Vitest with React Testing Library
- Mock Next.js navigation with `vi.mock('next/navigation')`

### E2E Tests

- Located in `e2e/` directory
- Use Playwright for browser automation
- Run against built static output or dev server

## Common Tasks

### Adding a New Public Page

1. Create `app/(public)/[route]/page.tsx`
2. Export metadata for SEO
3. Add translations if needed
4. Write unit tests
5. Test with MCP browser tools

### Adding a Protected Page

1. Create `app/(authenticated)/[route]/page.tsx`
2. Use 'use client' directive
3. Auth guard is automatic via layout
4. Test authentication flow

### Modifying Redux State

1. Add slice in `lib/store/slices/`
2. Export from `lib/store/index.ts`
3. Ensure persistence configuration if needed
4. Write tests for reducers

## Before Committing

1. Run `pnpm lint` - Fix ESLint errors
2. Run `pnpm type-check` - Fix TypeScript errors
3. Run `pnpm test` - All tests passing
4. Run `pnpm build` - Build succeeds
5. Test with MCP browser tools - UI works correctly
