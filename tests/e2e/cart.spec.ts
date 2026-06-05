import { test, expect } from '@playwright/test'

test.describe('Cart flow', () => {
  test('add product to cart and update quantity', async ({ page }) => {
    await page.goto('/catalog')
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 15000 })

    await page.locator('[data-testid="product-card"]').first().locator('a').first().click()
    await page.waitForURL(/\/catalog\/\d+/)

    await page.click('button:has-text("Add to Cart")')

    // Close the CartDrawer that opens automatically, then navigate via RouterLink
    await page.click('[data-testid="drawer-close"]')
    await page.locator('[data-testid="drawer-close"]').waitFor({ state: 'hidden' })
    await page.click('a[href="/cart"]')
    await page.waitForURL('/cart')

    const items = page.locator('[data-testid="cart-item"]')
    await expect(items).toHaveCount(1)

    await page.locator('[data-testid="cart-item"]').locator('button', { hasText: '+' }).click()

    await expect(page.locator('[data-testid="cart-total"]')).toBeVisible()
  })
})
