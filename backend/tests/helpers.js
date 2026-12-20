import request from 'supertest'
import app from '../app.js'

export async function registerUser(email = 'a@example.com') {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ email, password: 'password123' })
  return res.body.token
}

export const bearer = (token) => ({ Authorization: `Bearer ${token}` })
