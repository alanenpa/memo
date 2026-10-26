import { useState } from 'react'
import './AuthPage.css'
import { Link, useNavigate } from 'react-router'
import api from '../api'

const AuthForm = ({ mode, handleToken }) => {
  const isSignup = mode === 'signup'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    if (isSignup && password !== password2) {
      alert("Passwords don't match")
      setPassword2('')
      return
    }

    try {
      const endpoint = isSignup ? 'auth/register' : 'auth/login'
      const res = await api.post(endpoint, { email, password })
      handleToken(res.data.token)
      navigate('/')
    } catch (err) {
      alert(err.response?.data?.error || 'something went wrong')
    }

    setEmail('')
    setPassword('')
    setPassword2('')
  }

  return (
    <div className="authFormContainer">
      <form className="authForm" onSubmit={handleLogin}>
        <h2 style={{ textAlign: 'center' }}>
          {isSignup ? 'sign up' : 'login'}
        </h2>

        <div>
          <label>email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>
        </div>

        <div className="passwordInputs">
          <div>
            <label>password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            ></input>
          </div>
          {isSignup && (
            <div>
              <label>repeat password</label>
              <input
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
              ></input>
            </div>
          )}
        </div>

        <button type="submit">{isSignup ? 'sign up' : 'login'}</button>
      </form>
      {!isSignup && (
        <p style={{ textAlign: 'center' }}>
          don't have an account? <Link to="/signup">sign up here</Link>
        </p>
      )}
    </div>
  )
}

export default AuthForm
