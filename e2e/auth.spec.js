import { test, expect } from '@playwright/test'
import { signUp, createMemo, password } from './helpers.js'

test('sign up, create a memo, and find it after reloading and logging back in', async ({
  page,
}) => {
  const email = await signUp(page)
  await createMemo(page, 'Groceries', 'milk, eggs')

  await page.reload() // the token in localStorage and the memo in the database both survive
  await expect(page.getByRole('heading', { name: 'Groceries' })).toBeVisible()

  await page.getByRole('button', { name: 'log out' }).click()
  await expect(page.getByText(/to use memo/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Groceries' })).toHaveCount(0)

  await page.getByRole('link', { name: 'login', exact: true }).click()
  await page.getByLabel('email').fill(email)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Groceries' })).toBeVisible()
})

test('an invalid token logs the user out', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('token', 'not-a-real-token')
  )
  await page.goto('/')

  await expect(page.getByText(/to use memo/)).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('token'))).toBeNull()
})
