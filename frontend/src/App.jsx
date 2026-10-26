import { Link, Route, Routes } from 'react-router'
import NotesPage from './pages/NotesPage'
import AuthPage from './pages/AuthPage'
import './App.css'
import { useState } from 'react'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  const handleToken = (token) => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
    setToken(token)
  }

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navlink" style={{ color: 'white' }}>
          <b>memo</b>
        </Link>
        {token ? (
          <button className="navlink" onClick={() => handleToken(null)}>
            <b>log out</b>
          </button>
        ) : (
          <Link to="/login" className="navlink">
            <b>login</b>
          </Link>
        )}
      </nav>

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
