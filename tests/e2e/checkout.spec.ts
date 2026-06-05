import { test, expect } from '@playwright/test'

test.describe('Checkout flow', () => {
  test('complete checkout and cart clears', async ({ page }) => {
    await page.goto('/catalog')
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 15000 })

    await page.locator('[data-testid="product-card"]').first().locator('a').first().click()
    await page.waitForURL(/\/catalog\/\d+/)

    await page.click('button:has-text("Add to Cart")')

    // CartDrawer opens automatically — click "Proceed to Checkout" inside it (router.push, no reload)
    await page.click('button:has-text("Proceed to Checkout")')
    await page.waitForURL('/checkout')

    await page.fill('#firstName', 'Jan')
    await page.fill('#lastName', 'Novák')
    await page.fill('#email', 'jan@example.com')
    await page.fill('#phone', '+420 777 123 456')
    await page.fill('#address', 'Náměstí Míru 1')
    await page.fill('#city', 'Praha')
    await page.fill('#postalCode', '110 00')

    await page.click('button[type="submit"]')

    await expect(page.locator('[data-testid="success-message"]')).toBeVisible({ timeout: 10000 })

    await page.click('a[href="/cart"]')
    await page.waitForURL('/cart')
    await expect(page.locator('text=Your cart is empty')).toBeVisible()
  })
})
