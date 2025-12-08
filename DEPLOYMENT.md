# Deployment Guide

This document describes how to deploy the Lumina Next.js client to CloudFront or Cloudflare Pages.

## Build Process

The application is configured for static export (`output: 'export'` in `next.config.js`).

```bash
# Install dependencies
npm install

# Build for production
npm run build
```

The build outputs to the `out/` directory.

## CloudFront Deployment

### Prerequisites

- AWS Account with S3 and CloudFront access
- AWS CLI configured

### Steps

1. **Create S3 Bucket**

   ```bash
   aws s3 mb s3://lumina-client-prod
   ```

2. **Configure Bucket for Static Website Hosting**

   ```bash
   aws s3 website s3://lumina-client-prod --index-document index.html --error-document 404/index.html
   ```

3. **Upload Build Output**

   ```bash
   aws s3 sync out/ s3://lumina-client-prod --delete
   ```

4. **Create CloudFront Distribution**

   - Origin: S3 bucket
   - Default root object: `index.html`
   - Error pages:
     - 404 → `/404/index.html` (200 OK)
     - 403 → `/404/index.html` (200 OK)

5. **Configure Cache Behavior**

   - Cache static assets (`.js`, `.css`, `.png`, etc.) for 1 year
   - Cache HTML files for 1 hour (or use invalidations)

### Custom Domain

1. Create ACM certificate in `us-east-1`
2. Add alternate domain name to CloudFront
3. Update DNS to point to CloudFront distribution

## Cloudflare Pages Deployment

### Prerequisites

- Cloudflare account
- Repository connected to Cloudflare Pages

### Steps

1. **Connect Repository**

   - Go to Cloudflare Pages Dashboard
   - Click "Create a project"
   - Connect your Git repository

2. **Configure Build Settings**

   - Build command: `npm run build`
   - Build output directory: `out`
   - Root directory: `client-next` (if in monorepo)

3. **Environment Variables**

   Add all `NEXT_PUBLIC_*` variables in Cloudflare Pages settings:

   ```
   NEXT_PUBLIC_APP_URL=https://lumina.study
   NEXT_PUBLIC_KNOWLEDGE_BASE_URL=https://api.lumina.study
   NEXT_PUBLIC_OIDC_AUTHORITY=https://auth.lumina.study/realms/lumina
   NEXT_PUBLIC_OIDC_CLIENT_ID=lumina-client
   NEXT_PUBLIC_OIDC_REDIRECT_URI=https://lumina.study/
   NEXT_PUBLIC_OIDC_POST_LOGOUT_REDIRECT_URI=https://lumina.study/
   ```

4. **Deploy**

   Cloudflare Pages automatically deploys on push to main branch.

### Custom Domain

1. Go to project settings → Custom domains
2. Add your domain
3. Cloudflare automatically provisions SSL

## Environment Variables

See `.env.example` for all available environment variables.

### Required for Production

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_APP_URL` | Application URL for metadata |
| `NEXT_PUBLIC_KNOWLEDGE_BASE_URL` | Knowledge Base API endpoint |
| `NEXT_PUBLIC_OIDC_AUTHORITY` | Keycloak/OIDC authority URL |
| `NEXT_PUBLIC_OIDC_CLIENT_ID` | OIDC client ID |
| `NEXT_PUBLIC_OIDC_REDIRECT_URI` | OAuth redirect URI |

### Build-time vs Runtime

All `NEXT_PUBLIC_*` variables are embedded at build time. To change them, you must rebuild the application.

For server-side variables (like `KNOWLEDGE_BASE_URL`), these are used during `npm run build` for static page generation.

## Client-Side Routing

Since this is a static export, client-side routing is handled by the browser. The hosting platform must be configured to:

1. Serve `index.html` for all routes (for SPA fallback)
2. Or serve the correct HTML file for each route (default behavior with `trailingSlash: true`)

Both CloudFront and Cloudflare Pages handle this automatically when configured with the error page fallback.

## Cache Strategy

The build output includes:

- **HTML files**: Should be cached briefly (1 hour) or invalidated on deploy
- **JS/CSS chunks**: Include content hash, can be cached indefinitely
- **Static assets**: Can be cached indefinitely

### CloudFront Cache Policy Example

```json
{
  "DefaultTTL": 86400,
  "MaxTTL": 31536000,
  "MinTTL": 0,
  "PathPatterns": [
    {
      "PathPattern": "/_next/static/*",
      "TTL": 31536000
    },
    {
      "PathPattern": "*.html",
      "TTL": 3600
    }
  ]
}
```

## Monitoring

### Health Check

The application serves static files, so health checks should target:

- `/` - Home page
- `/_next/static/*` - Static assets

### Error Tracking

Consider integrating:

- Sentry for client-side error tracking
- CloudWatch (AWS) or Workers Analytics (Cloudflare) for traffic monitoring

## Rollback

Since this is a static site:

1. Keep previous builds in S3/object storage
2. Rollback by syncing the previous build folder
3. Invalidate CloudFront cache after rollback

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_APP_URL: ${{ vars.NEXT_PUBLIC_APP_URL }}
          # Add other env vars...

      - name: Deploy to S3
        run: aws s3 sync out/ s3://${{ vars.S3_BUCKET }} --delete
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}

      - name: Invalidate CloudFront
        run: aws cloudfront create-invalidation --distribution-id ${{ vars.CLOUDFRONT_DIST_ID }} --paths "/*"
```
