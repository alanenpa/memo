import { describe, it, expect, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../tests/server.js'
import { renderNotes, mockMemoList, memoA, memoB } from '../tests/helpers.jsx'

const currentPath = () => screen.getByTestId('location').textContent

describe('listing', () => {
  it('shows the memos returned by the API', async () => {
    mockMemoList([memoA, memoB])
    renderNotes()
    expect(await screen.findByText('Groceries')).toBeInTheDocument()
    expect(screen.getByText('Ideas')).toBeInTheDocument()
  })

  it('asks to log in and makes no request when logged out', () => {
    renderNotes({ token: null }) // no handler registered: a request would fail the test
    expect(screen.getByText(/to use memo/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '+' })).not.toBeInTheDocument()
  })

  it('sends the stored token with API requests', async () => {
    localStorage.setItem('token', 'abc123')
    let auth
    server.use(
      http.get('*/api/memos', ({ request }) => {
        auth = request.headers.get('authorization')
        return HttpResponse.json([])
      })
    )
    renderNotes({ token: 'abc123' })
    await waitFor(() => expect(auth).toBe('Bearer abc123'))
  })
})

describe('modal and URL', () => {
  it('opens a memo in a modal and puts its id in the URL', async () => {
    mockMemoList([memoA])
    const user = userEvent.setup()
    renderNotes()

    await user.click(await screen.findByText('Groceries'))

    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('milk, eggs')).toBeInTheDocument()
    expect(currentPath()).toBe('/memo/a1')
  })

  it('closes with the close button and returns to /', async () => {
    mockMemoList([memoA])
    const user = userEvent.setup()
    renderNotes()
    await user.click(await screen.findByText('Groceries'))

    const dialog = await screen.findByRole('dialog')
    await user.click(within(dialog).getByRole('button', { name: 'close' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(currentPath()).toBe('/')
  })

  it('closes when the user goes back', async () => {
    mockMemoList([memoA])
    const user = userEvent.setup()
    renderNotes()
    await user.click(await screen.findByText('Groceries'))
    await screen.findByRole('dialog')

    await user.click(screen.getByRole('button', { name: 'test-back' }))

    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    )
    expect(currentPath()).toBe('/')
  })

  it('opens the right memo when the page loads at /memo/:id', async () => {
    mockMemoList([memoA, memoB])
    renderNotes({ route: '/memo/b2' })

    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('Ideas')).toBeInTheDocument()
  })

  it('does not open a modal for an unknown id', async () => {
    mockMemoList([memoA])
    renderNotes({ route: '/memo/nope' })

    await screen.findByText('Groceries') // wait until loading has finished
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('create, edit, delete', () => {
  it('creates a memo and shows it in the list', async () => {
    mockMemoList([])
    let posted
    server.use(
      http.post('*/api/memos', async ({ request }) => {
        posted = await request.json()
        return HttpResponse.json(
          { id: 'n1', ...posted, updatedAt: new Date().toISOString() },
          { status: 201 }
        )
      })
    )
    const user = userEvent.setup()
    renderNotes()

    await user.click(screen.getByRole('button', { name: '+' }))
    await user.type(screen.getByLabelText('Title'), 'New title')
    await user.type(screen.getByLabelText('Body'), 'New body')
    await user.click(screen.getByRole('button', { name: 'submit' }))

    expect(await screen.findByText('New title')).toBeInTheDocument()
    expect(posted).toMatchObject({ title: 'New title', body: 'New body' })
  })

  it('edits a memo and shows the updated version', async () => {
    mockMemoList([memoA])
    server.use(
      http.put('*/api/memos/:id', async ({ request, params }) => {
        const body = await request.json()
        return HttpResponse.json({
          ...memoA,
          ...body,
          id: params.id,
          updatedAt: new Date().toISOString(),
        })
      })
    )
    const user = userEvent.setup()
    renderNotes()
    await user.click(await screen.findByText('Groceries'))
    await user.click(await screen.findByRole('button', { name: 'edit' }))

    const title = screen.getByLabelText('Title')
    expect(title).toHaveValue('Groceries') // the form is prefilled
    await user.clear(title)
    await user.type(title, 'Shopping')
    await user.click(screen.getByRole('button', { name: 'save' }))

    // the "edit" button only exists in the view modal, so this waits for the switch back
    await screen.findByRole('button', { name: 'edit' })
    const dialog = screen.getByRole('dialog')
    expect(
      within(dialog).getByRole('heading', { name: 'Shopping' })
    ).toBeInTheDocument()
  })

  it('deletes a memo after confirmation', async () => {
    mockMemoList([memoA, memoB])
    let deletedId
    server.use(
      http.delete('*/api/memos/:id', ({ params }) => {
        deletedId = params.id
        return new HttpResponse(null, { status: 204 })
      })
    )
    const user = userEvent.setup()
    renderNotes()
    await user.click(await screen.findByText('Groceries'))
    await user.click(await screen.findByRole('button', { name: 'delete' }))

    expect(screen.getByText('Delete memo?')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'confirm delete' }))

    await waitFor(() =>
      expect(screen.queryByText('Groceries')).not.toBeInTheDocument()
    )
    expect(deletedId).toBe('a1')
    expect(screen.getByText('Ideas')).toBeInTheDocument() // the other memo is untouched
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(currentPath()).toBe('/')
  })

  it('keeps the form and its contents when saving fails', async () => {
    mockMemoList([])
    server.use(http.post('*/api/memos', () => HttpResponse.error()))
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    renderNotes()

    await user.click(screen.getByRole('button', { name: '+' }))
    await user.type(screen.getByLabelText('Title'), 'New title')
    await user.type(screen.getByLabelText('Body'), 'New body')
    await user.click(screen.getByRole('button', { name: 'submit' }))

    // wait until the failure has actually been handled, then check the form survived
    await waitFor(() =>
      expect(errorSpy).toHaveBeenCalledWith('failed to create memo:', undefined)
    )
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByLabelText('Title')).toHaveValue('New title')
    expect(screen.getByLabelText('Body')).toHaveValue('New body')
  })

  it('discards unsaved text when the form is closed and reopened', async () => {
    mockMemoList([])
    const user = userEvent.setup()
    renderNotes()

    await user.click(screen.getByRole('button', { name: '+' }))
    await user.type(screen.getByLabelText('Title'), 'draft')
    await user.click(screen.getByRole('button', { name: 'close' }))
    await user.click(screen.getByRole('button', { name: '+' }))

    expect(screen.getByLabelText('Title')).toHaveValue('')
  })
})
