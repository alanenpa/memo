import { test, expect } from '@playwright/test'
import { signUp, createMemo } from './helpers.js'

test('edit and delete a memo', async ({ page }) => {
  await signUp(page)
  await createMemo(page, 'Groceries', 'milk, eggs')

  await page.getByRole('heading', { name: 'Groceries' }).click()
  await expect(page).toHaveURL(/\/memo\/.+/)
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByText('milk, eggs')).toBeVisible()

  await dialog.getByRole('button', { name: 'edit' }).click()
  await page.getByLabel('Title').fill('Shopping')
  await page.getByRole('button', { name: 'save' }).click()
  await expect(dialog.getByRole('heading', { name: 'Shopping' })).toBeVisible()

  await dialog.getByRole('button', { name: 'delete', exact: true }).click()
  await dialog.getByRole('button', { name: 'confirm delete' }).click()

  await expect(dialog).toHaveCount(0)
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: 'Shopping' })).toHaveCount(0)
})
