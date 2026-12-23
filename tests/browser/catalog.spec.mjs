import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

test.beforeEach(async ({ page }) => {
  await page.goto(pathToFileURL(resolve('preview.html')).href)
  await expect(page.getByRole('heading', { name: 'MD UI' })).toBeVisible()
})
test('keyboard, native modal and focus restoration', async ({ page }) => {
  await page.getByRole('button', { name: 'Interações', exact: true }).click()
  const tab = page.getByRole('tab', { name: 'Projeto' })
  await tab.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Histórico' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await page.keyboard.press('Home')
  await expect(tab).toBeFocused()
  const trigger = page.getByRole('button', { name: 'Arquivar projeto' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('button', { name: 'Cancelar' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button', { name: 'Confirmar' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
})

for (const theme of ['light', 'dark']) {
  for (const width of [320, 1280]) {
    test(theme + ' at ' + width + ' CSS pixels', async ({ page }, info) => {
      await page.setViewportSize({ width, height: 850 })
      await page.getByLabel('Tema', { exact: true }).selectOption(theme)
      for (const link of await page
        .getByRole('navigation')
        .getByRole('button')
        .all()) {
        await link.click()
        await expect(link).toHaveAttribute('aria-pressed', 'true')
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width)
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        expect
          .soft(
            result.violations.map((issue) => [
              issue.id,
              issue.nodes.map((node) => node.target),
            ]),
          )
          .toEqual([])
        await info.attach(await link.innerText(), {
          body: await page.screenshot({ fullPage: true }),
          contentType: 'image/png',
        })
      }
    })
  }
}

test('the confirmation preserves a keyboard target after the action', async ({
  page,
}) => {
  await page.getByRole('button', { name: 'Interações', exact: true }).click()
  const trigger = page.getByRole('button', { name: 'Arquivar projeto' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(
    page.getByRole('button', { name: 'Restaurar projeto' }),
  ).toBeFocused()
})
