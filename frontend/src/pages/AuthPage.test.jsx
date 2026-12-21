import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../tests/server.js'
import { renderApp, mockMemoList, memoA } from '../tests/helpers.jsx'

const currentPath = () => screen.getByTestId('location').textContent

let alertSpy
beforeEach(() => {
  alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})
})

describe('login', () => {
  it('logs in, stores the token and lands on the notes page', async () => {
    let sent
    server.use(
      http.post('*/api/auth/login', async ({ request }) => {
        sent = await request.json()
        return HttpResponse.json({ token: 'jwt-123' })
      })
    )
    mockMemoList([memoA])
    const user = userEvent.setup()
    renderApp({ route: '/login' })

    await user.type(screen.getByLabelText('email'), 'a@example.com')
    await user.type(screen.getByLabelText('password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'login' }))

    expect(await screen.findByText('Groceries')).toBeInTheDocument()
    expect(sent).toEqual({ email: 'a@example.com', password: 'password123' })
    expect(localStorage.getItem('token')).toBe('jwt-123')
    expect(currentPath()).toBe('/')
    expect(screen.getByRole('button', { name: 'log out' })).toBeInTheDocument()
  })

  it('shows the API error and stays on the page when login fails', async () => {
    server.use(
      http.post('*/api/auth/login', () =>
        HttpResponse.json({ error: 'invalid credentials' }, { status: 401 })
      )
    )
    const user = userEvent.setup()
    renderApp({ route: '/login' })

    await user.type(screen.getByLabelText('email'), 'a@example.com')
    await user.type(screen.getByLabelText('password'), 'wrong')
    await user.click(screen.getByRole('button', { name: 'login' }))

    await waitFor(() =>
      expect(alertSpy).toHaveBeenCalledWith('invalid credentials')
    )
    expect(currentPath()).toBe('/login')
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('shows a generic message when the server cannot be reached', async () => {
    server.use(http.post('*/api/auth/login', () => HttpResponse.error()))
    const user = userEvent.setup()
    renderApp({ route: '/login' })

    await user.type(screen.getByLabelText('email'), 'a@example.com')
    await user.type(screen.getByLabelText('password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'login' }))

    await waitFor(() =>
      expect(alertSpy).toHaveBeenCalledWith('something went wrong')
    )
  })

  it('links from login to signup', async () => {
    const user = userEvent.setup()
    renderApp({ route: '/login' })

    await user.click(screen.getByRole('link', { name: 'sign up here' }))

    expect(currentPath()).toBe('/signup')
    expect(screen.getByRole('heading', { name: 'sign up' })).toBeInTheDocument()
  })
})

describe('signup', () => {
  it('registers, stores the token and lands on the notes page', async () => {
    let sent
    server.use(
      http.post('*/api/auth/register', async ({ request }) => {
        sent = await request.json()
        return HttpResponse.json({ token: 'jwt-456' }, { status: 201 })
      })
    )
    mockMemoList([])
    const user = userEvent.setup()
    renderApp({ route: '/signup' })

    await user.type(screen.getByLabelText('email'), 'new@example.com')
    await user.type(screen.getByLabelText('password'), 'password123')
    await user.type(screen.getByLabelText('repeat password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'sign up' }))

    expect(
      await screen.findByRole('button', { name: 'log out' })
    ).toBeInTheDocument()
    expect(sent).toEqual({ email: 'new@example.com', password: 'password123' }) // no repeat password
    expect(localStorage.getItem('token')).toBe('jwt-456')
    expect(currentPath()).toBe('/')
  })

  it('rejects mismatched passwords without calling the API', async () => {
    // no handler registered: any request would fail the test
    const user = userEvent.setup()
    renderApp({ route: '/signup' })

    await user.type(screen.getByLabelText('email'), 'new@example.com')
    await user.type(screen.getByLabelText('password'), 'password123')
    await user.type(screen.getByLabelText('repeat password'), 'different')
    await user.click(screen.getByRole('button', { name: 'sign up' }))

    expect(alertSpy).toHaveBeenCalledWith("Passwords don't match")
    expect(currentPath()).toBe('/signup')
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('shows the API error when the email is already taken', async () => {
    server.use(
      http.post('*/api/auth/register', () =>
        HttpResponse.json({ error: 'Already exists' }, { status: 409 })
      )
    )
    const user = userEvent.setup()
    renderApp({ route: '/signup' })

    await user.type(screen.getByLabelText('email'), 'taken@example.com')
    await user.type(screen.getByLabelText('password'), 'password123')
    await user.type(screen.getByLabelText('repeat password'), 'password123')
    await user.click(screen.getByRole('button', { name: 'sign up' }))

    await waitFor(() => expect(alertSpy).toHaveBeenCalledWith('Already exists'))
    expect(currentPath()).toBe('/signup')
  })
})

describe('logging out', () => {
  it('clears the token and returns to the logged-out state', async () => {
    localStorage.setItem('token', 'jwt-123') // the app starts out logged in
    mockMemoList([memoA])
    const user = userEvent.setup()
    renderApp()

    await screen.findByText('Groceries')
    await user.click(screen.getByRole('button', { name: 'log out' }))

    expect(localStorage.getItem('token')).toBeNull()
    await waitFor(() =>
      expect(screen.queryByText('Groceries')).not.toBeInTheDocument()
    )
    expect(screen.getByText(/to use memo/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'login' })).toBeInTheDocument()
  })
})

describe('expired session', () => {
  it('logs the user out when the API rejects the token', async () => {
    localStorage.setItem('token', 'expired-token') // the app starts out logged in
    server.use(
      http.get('*/api/memos', () =>
        HttpResponse.json(
          { error: 'Invalid or expired token' },
          { status: 401 }
        )
      )
    )
    renderApp()

    expect(await screen.findByText(/to use memo/i)).toBeInTheDocument()
    expect(localStorage.getItem('token')).toBeNull()
    expect(screen.getByRole('link', { name: 'login' })).toBeInTheDocument()
  })
})
