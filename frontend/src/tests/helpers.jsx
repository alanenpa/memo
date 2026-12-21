import { render } from '@testing-library/react'
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router'
import { http, HttpResponse } from 'msw'
import { server } from './server.js'
import NotesPage from '../pages/NotesPage.jsx'
import App from '../App.jsx'

export const memoA = {
  id: 'a1',
  title: 'Groceries',
  body: 'milk, eggs',
  updatedAt: '2026-12-02T10:00:00.000Z',
}
export const memoB = {
  id: 'b2',
  title: 'Ideas',
  body: 'write more tests',
  updatedAt: '2026-12-01T10:00:00.000Z',
}

export const mockMemoList = (memos) =>
  server.use(http.get('*/api/memos', () => HttpResponse.json(memos)))

// Test-only helpers: show the current URL on screen, and a button that goes "back"
function LocationDisplay() {
  const { pathname } = useLocation()
  return <div data-testid="location">{pathname}</div>
}

function TestBackButton() {
  const navigate = useNavigate()
  return <button onClick={() => navigate(-1)}>test-back</button>
}

// Same two routes as App.jsx, minus Navbar and the auth pages
export function renderNotes({ route = '/', token = 'test-token' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path="/" element={<NotesPage token={token} />} />
        <Route path="/memo/:id" element={<NotesPage token={token} />} />
      </Routes>
      <LocationDisplay />
      <TestBackButton />
    </MemoryRouter>
  )
}

export function renderApp({ route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
      <LocationDisplay />
    </MemoryRouter>
  )
}
