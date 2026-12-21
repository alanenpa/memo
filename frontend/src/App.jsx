import { Link, Route, Routes } from 'react-router'
import NotesPage from './pages/NotesPage'
import AuthPage from './pages/AuthPage'
import './App.css'
import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import Navbar from './components/Navbar'
import api from './api'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  const handleToken = useCallback((token) => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
    setToken(token)
  }, [])

  useLayoutEffect(() => {
    const id = api.interceptors.response.use(
      (res) => res,
      (error) => {
        // a failed login is also a 401 (wrong password), not an expired session
        const isAuthRequest = /^\/?auth\//.test(error.config?.url ?? '')
        if (error.response?.status === 401 && !isAuthRequest) handleToken(null)
        return Promise.reject(error)
      }
    )
    return () => api.interceptors.response.eject(id) // remove it when App unmounts
  }, [handleToken])

  return (
    <>
      <Navbar token={token} handleToken={handleToken} />
      <Routes>
        <Route path="/" element={<NotesPage token={token} />} />
        <Route path="/memo/:id" element={<NotesPage token={token} />} />
        <Route
          path="/login"
          element={<AuthPage mode="login" handleToken={handleToken} />}
        />
        <Route
          path="/signup"
          element={<AuthPage mode="signup" handleToken={handleToken} />}
        />
      </Routes>
    </>
  )
}

export default App
