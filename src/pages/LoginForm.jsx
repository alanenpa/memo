import { useState } from 'react'
import './LoginForm.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    console.log(username, password)

    setUsername('')
    setPassword('')
  }

  return (
    <div className='loginFormContainer'>
      <form className='loginForm' onSubmit={handleLogin}>
        <h2 style={{ textAlign: 'center' }}>login</h2>
        <div>
          <label>username</label>
          <input value={username} onChange={e => setUsername(e.target.value)}></input>
        </div>
        <div>
          <label>password</label>
          <input type='password' value={password} onChange={e => setPassword(e.target.value)}></input>
        </div>
        <button type='submit'>login</button>
      </form>
    </div>
  )
}

export default LoginForm