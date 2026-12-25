import { test, expect } from '@playwright/test'
import { routes } from '../src/app/sitemap'

for (const width of [360, 390, 820, 1366]) {
  test(`every page fits a ${width}px screen, with its title below the header`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    for (const { path } of [...routes, { path: '/404.html' }]) {
      await page.goto(path)
      const { overflow, titleTop, headerBottom } = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        titleTop: document.querySelector('h1')!.getBoundingClientRect().top,
        headerBottom: document.querySelector('header')!.getBoundingClientRect().bottom,
      }))
      expect(overflow, `${path} scrolls sideways`).toBeLessThanOrEqual(0)
      expect(titleTop, `${path} title sits behind the header`).toBeGreaterThan(headerBottom)
    }
  })
}

test('the phone menu opens and leads to a section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const link = page.locator('header').getByRole('link', { name: 'Services' })
  await expect(link).toBeInViewport({ ratio: 1 })
  await link.click()
  await expect(page.locator('#services h2')).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible()
})

for (const [path, section] of [
  ['about-us', 'about'],
  ['services', 'services'],
  ['contact-us', 'contact'],
  ['donate', 'contact'],
  ['volunteer', 'contact'],
]) {
  test(`the old address /${path}/ leads to #${section}`, async ({ page }) => {
    await page.goto(`/${path}/`)
    await expect(page).toHaveURL(new RegExp(`/#${section}$`))
  })
}
