import { test, expect } from '@playwright/test'

test.describe('Catalog page', () => {
  test('shows products and category filter works', async ({ page }) => {
    await page.goto('/catalog')

    await page.waitForSelector('[data-testid="product-card"]', { timeout: 15000 })

    const cards = page.locator('[data-testid="product-card"]')
    const initialCount = await cards.count()
    expect(initialCount).toBeGreaterThan(0)

    await page.click('label:has-text("electronics")')

    await page.waitForTimeout(500)

    const filtered = page.locator('[data-testid="product-card"]')
    const filteredCount = await filtered.count()
    expect(filteredCount).toBeLessThan(initialCount)

    await expect(page).toHaveURL(/category=electronics/)
  })
})
