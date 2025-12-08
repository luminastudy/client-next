# Lumina Client (Next.js)

The Lumina learning platform frontend, built with Next.js App Router and Static Site Generation (SSG).

## Technology Stack

- **Next.js 15** - App Router with static export
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Redux Toolkit** - State management
- **i18next** - Internationalization (EN, HE/RTL, ES)
- **react-oidc-context** - Authentication

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 10+

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production (static export to `out/`) |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm type-check` | Run TypeScript type checking |
| `pnpm test` | Run unit tests |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm test:coverage` | Run tests with coverage |
| `pnpm test:e2e` | Run Playwright E2E tests |
| `pnpm storybook` | Start Storybook dev server |
| `pnpm build-storybook` | Build Storybook |

## Project Structure

```
client-next/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public SSG pages
│   ├── (authenticated)/   # Protected CSR pages
│   ├── (auth)/            # Auth flow pages
│   ├── layout.tsx         # Root layout
│   ├── not-found.tsx      # 404 page
│   └── providers.tsx      # Client providers
├── components/            # React components
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities and services
│   ├── store/            # Redux store
│   ├── auth/             # OIDC configuration
│   └── i18n/             # Internationalization
├── e2e/                   # Playwright E2E tests
├── out/                   # Static build output
└── public/               # Static assets
```

## Architecture

### Rendering Strategy

- **SSG (Static Site Generation)** - Public pages pre-rendered at build time
- **CSR (Client-Side Rendering)** - Authenticated pages require JavaScript

### Route Groups

| Group | Path | Rendering | Description |
|-------|------|-----------|-------------|
| `(public)` | `/`, `/courses`, `/about` | SSG | Public content |
| `(authenticated)` | `/my-journey`, `/settings` | CSR | Requires auth |
| `(auth)` | `/reset-password` | CSR | Auth flows |

### State Management

- **Redux Toolkit** - Global state with persistence
- **RTK Query** - Server state management
- **Redux Persist** - State persistence to localStorage

## Internationalization

Supported languages:
- English (`en`) - LTR
- Hebrew (`he`) - RTL
- Spanish (`es`) - LTR

Language files are in `lib/i18n/dictionaries/`.

## Testing

### Unit Tests

```bash
pnpm test              # Run once
pnpm test:watch        # Watch mode
pnpm test:coverage     # With coverage
```

### E2E Tests

```bash
pnpm test:e2e          # Run Playwright tests
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy

```bash
# Build static site
pnpm build

# Output is in ./out/
# Deploy to any static hosting (CloudFront, Cloudflare Pages, etc.)
```

## Environment Variables

See [.env.example](./.env.example) for all configuration options.

Required variables:
- `NEXT_PUBLIC_APP_URL` - Application URL
- `KNOWLEDGE_BASE_URL` - API server URL
- `NEXT_PUBLIC_OIDC_AUTHORITY` - Auth server URL
- `NEXT_PUBLIC_OIDC_CLIENT_ID` - OIDC client ID

## License

Private - All rights reserved.
