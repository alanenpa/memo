import { describe, it, expect } from 'vitest'
import request from 'supertest'
import jwt from 'jsonwebtoken'
import app from '../app.js'

const creds = { email: 'a@example.com', password: 'password123' }

describe('POST /api/auth/register', () => {
  it('creates a user and returns only a token', async () => {
    const res = await request(app).post('/api/auth/register').send(creds)
    expect(res.status).toBe(201)
    expect(Object.keys(res.body)).toEqual(['token'])
  })

  it('rejects a duplicate email with 409', async () => {
    await request(app).post('/api/auth/register').send(creds)
    const res = await request(app).post('/api/auth/register').send(creds)
    expect(res.status).toBe(409)
  })
})

describe('POST /api/auth/login', () => {
  it('returns only a token for valid credentials', async () => {
    await request(app).post('/api/auth/register').send(creds)
    const res = await request(app).post('/api/auth/login').send(creds)
    expect(res.status).toBe(200)
    expect(Object.keys(res.body)).toEqual(['token'])
  })

  it('rejects a wrong password with 401', async () => {
    await request(app).post('/api/auth/register').send(creds)
    const res = await request(app)
      .post('/api/auth/login')
      .send({ ...creds, password: 'wrong' })
    expect(res.status).toBe(401)
  })

  it('rejects an unknown user with 401', async () => {
    const res = await request(app).post('/api/auth/login').send(creds)
    expect(res.status).toBe(401)
  })
})

describe('authenticate middleware', () => {
  it('returns 401 when no token is sent', async () => {
    const res = await request(app).get('/api/memos')
    expect(res.status).toBe(401)
  })

  it('returns 401 for a malformed token', async () => {
    const res = await request(app)
      .get('/api/memos')
      .set('Authorization', 'Bearer not-a-real-token')
    expect(res.status).toBe(401)
  })

  it('returns 401 for an expired token', async () => {
    const expired = jwt.sign({ userId: 'x' }, process.env.JWT_SECRET, {
      expiresIn: -10,
    })
    const res = await request(app)
      .get('/api/memos')
      .set('Authorization', `Bearer ${expired}`)
    expect(res.status).toBe(401)
  })

  it('returns 401 for a token signed with a different secret', async () => {
    const forged = jwt.sign({ userId: 'x' }, 'some-other-secret')
    const res = await request(app)
      .get('/api/memos')
      .set('Authorization', `Bearer ${forged}`)
    expect(res.status).toBe(401)
  })
})
