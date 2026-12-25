import { useId, useState } from 'react'
import './AuthPage.css'
import { Link, useNavigate } from 'react-router'
import api from '../api'

const AuthForm = ({ mode, handleToken }) => {
  const isSignup = mode === 'signup'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')

  const navigate = useNavigate()
  const id = useId()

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
      setEmail('')
      setPassword('')
      setPassword2('')
    } catch (err) {
      console.error('failed to login', err.response?.data)
      alert(err.response?.data?.error || 'something went wrong')
    }
  }

  return (
    <div className="authFormContainer">
      <form className="authForm" onSubmit={handleLogin}>
        <h2 style={{ textAlign: 'center' }}>
          {isSignup ? 'sign up' : 'login'}
        </h2>

        <div>
          <label htmlFor={`${id}-email`}>email</label>
          <input
            id={`${id}-email`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          ></input>
        </div>

        <div className="passwordInputs">
          <div>
            <label htmlFor={`${id}-password`}>password</label>
            <input
              id={`${id}-password`}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            ></input>
          </div>
          {isSignup && (
            <div>
              <label htmlFor={`${id}-password2`}>repeat password</label>
              <input
                id={`${id}-password2`}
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
