import { randomUUID } from 'node:crypto'
import { expect } from '@playwright/test'

export const password = 'password123'

// a fresh user per test keeps tests independent without resetting the database
export const uniqueEmail = () => `user-${randomUUID()}@example.com`

export async function signUp(page, email = uniqueEmail()) {
  await page.goto('/signup')
  await page.getByLabel('email').fill(email)
  await page.getByLabel('password', { exact: true }).fill(password)
  await page.getByLabel('repeat password').fill(password)
  await page.getByRole('button', { name: 'sign up', exact: true }).click()
  await expect(page.getByRole('button', { name: 'log out' })).toBeVisible()
  return email
}

export async function createMemo(page, title, body) {
  await page.getByRole('button', { name: '+' }).click()
  await page.getByLabel('Title').fill(title)
  await page.getByLabel('Body').fill(body)
  await page.getByRole('button', { name: 'submit' }).click()
  await expect(page.getByRole('heading', { name: title })).toBeVisible()
}
