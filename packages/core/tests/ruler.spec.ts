import { test, expect } from '@playwright/test'

test('large line charts show and update tooltips without point markers', async ({ page }) => {
	const errors: string[] = []
	page.on('pageerror', error => errors.push(error.message))
	await page.goto('/tests/fixtures/ruler.html')
	const backdrop = page.locator('svg.chart-grid-backdrop')
	await expect(backdrop).toBeVisible()
	await expect(page.locator('circle[role=graphics-symbol]')).toHaveCount(0)
	const bounds = await backdrop.boundingBox()
	if (!bounds) throw new Error('Chart backdrop has no bounds')
	const tooltip = page.locator('div.cds--cc--tooltip')
	const ruler = page.locator('g.ruler')

	await page.mouse.move(bounds.x + bounds.width / 4, bounds.y + bounds.height / 2)
	await expect(tooltip).toHaveAttribute('aria-hidden', 'false', { timeout: 300 })
	await expect(tooltip).toContainText('Series 9')
	const firstPosition = await ruler.locator('line').getAttribute('x1')

	await page.mouse.move(bounds.x + (bounds.width * 3) / 4, bounds.y + bounds.height / 2)
	await expect(ruler.locator('line')).not.toHaveAttribute('x1', firstPosition, { timeout: 300 })
	await expect(tooltip).toHaveAttribute('aria-hidden', 'false')

	await page.mouse.move(0, 0)
	await expect(tooltip).toHaveAttribute('aria-hidden', 'true')
	await expect(ruler).toHaveAttribute('opacity', '0')

	await page.getByRole('button', { name: 'Update data' }).click()
	await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2)
	await expect(tooltip).toHaveAttribute('aria-hidden', 'false')
	await expect(tooltip).toContainText('100')
	expect(errors).toEqual([])
})
