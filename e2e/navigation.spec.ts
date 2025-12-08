import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test('homepage loads and has correct title', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Lumina/)
  })

  test('about page is accessible', async ({ page }) => {
    await page.goto('/about/')
    await expect(page.locator('h1')).toContainText(/About/)
  })

  test('courses page loads', async ({ page }) => {
    await page.goto('/courses/')
    await expect(page.locator('h1')).toContainText(/Course/)
  })

  test('terms page loads', async ({ page }) => {
    await page.goto('/terms/')
    await expect(page.locator('h1')).toContainText(/Terms/)
  })

  test('privacy page loads', async ({ page }) => {
    await page.goto('/privacy/')
    await expect(page.locator('h1')).toContainText(/Privacy/)
  })
})

test.describe('Accessibility', () => {
  test('skip to content link is present', async ({ page }) => {
    await page.goto('/')
    const skipLink = page.getByRole('link', { name: /skip to content/i })
    // Skip link should be in the DOM but visually hidden
    await expect(skipLink).toBeAttached()
  })

  test('main content has id for skip link target', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#main-content')).toBeAttached()
  })
})

test.describe('Header Navigation', () => {
  test('header contains main navigation links', async ({ page }) => {
    // Use desktop viewport since nav links are hidden on mobile
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto('/')

    // Wait for hydration to complete (Loading text disappears)
    await expect(page.getByText('Loading...')).not.toBeVisible({ timeout: 10000 })

    const header = page.locator('header')

    // Check for logo/home link
    await expect(header.getByRole('link', { name: /lumina/i })).toBeVisible()

    // Check for main nav links (visible on desktop after hydration)
    await expect(header.getByRole('link', { name: 'Courses', exact: true })).toBeVisible()
  })

  test('logo links to homepage', async ({ page }) => {
    await page.goto('/about/')

    // Click the logo
    await page.getByRole('link', { name: /lumina/i }).first().click()

    // Should be back at homepage
    await expect(page).toHaveURL('/')
  })
})

test.describe('Responsive Design', () => {
  test('mobile viewport renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    // Page should still load without errors
    await expect(page.locator('#main-content')).toBeVisible()
  })
})
