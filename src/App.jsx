import { Link, Route, Routes } from 'react-router'
import NotesPage from './pages/NotesPage'
import LoginForm from './pages/LoginForm'
import './App.css'

function App() {
  return (
    <>
      <nav className='navbar'>
        <Link to='/' style={{ textDecoration: 'none', color: 'white' }}>
          <b>memo</b>
        </Link>
        <Link to='/login' style={{ textDecoration: 'none', color: 'whitesmoke' }}>
          <b>login</b>
        </Link>
      </nav>

      <Routes>
        <Route path='/' element={<NotesPage />} />
        <Route path='/login' element={<LoginForm />} />
      </Routes>
    </>
  )
}

export default App
