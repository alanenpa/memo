import { useState } from 'react'
import './AuthPage.css'
import { Link } from 'react-router'

const AuthForm = ({ mode }) => {
  const isSignup = mode === 'signup'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()

    if (isSignup && password !== password2) {
      alert('Passwords don\'t match')
      setPassword2('')
      return
    }

    console.log(username, password)

    setUsername('')
    setPassword('')
  }

  return (
    <div className='authFormContainer'>
      <form className='authForm' onSubmit={handleLogin}>
        <h2 style={{ textAlign: 'center' }}>
          {isSignup ? 'sign up' : 'login'}
        </h2>

        <div>
          <label>username</label>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}>
          </input>
        </div>

        <div className='passwordInputs'>
          <div>
            <label>password</label>
            <input
              type='password'
              value={password}
              onChange={e => setPassword(e.target.value)}>
            </input>
          </div>
          {isSignup &&
            <div>
              <label>repeat password</label>
              <input
                type='password'
                value={password2}
                onChange={e => setPassword2(e.target.value)}>
              </input>
            </div>}
        </div>

        <button type='submit'>
          {isSignup ? 'sign up' : 'login'}
        </button>
      </form>
      {!isSignup && <p style={{ textAlign: 'center' }}>
        don't have an account? <Link to='/signup'>sign up here</Link>
      </p>}
    </div>
  )
}

export default AuthForm