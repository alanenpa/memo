import { describe, it, expect } from 'vitest'
import request from 'supertest'
import app from '../app.js'
import { registerUser, bearer } from './helpers.js'

const createMemo = (token, data = { title: 'Title', body: 'Body' }) =>
  request(app).post('/api/memos').set(bearer(token)).send(data)

describe('memo CRUD', () => {
  it('creates a memo and lists it', async () => {
    const token = await registerUser()
    const created = await createMemo(token)
    expect(created.status).toBe(201)

    const list = await request(app).get('/api/memos').set(bearer(token))
    expect(list.body).toHaveLength(1)
    expect(list.body[0].title).toBe('Title')
  })

  it('updates a memo', async () => {
    const token = await registerUser()
    const { body: memo } = await createMemo(token)

    const res = await request(app)
      .put(`/api/memos/${memo.id}`)
      .set(bearer(token))
      .send({ title: 'New', body: 'New body' })
    expect(res.status).toBe(200)
    expect(res.body.title).toBe('New')
  })

  it('deletes a memo', async () => {
    const token = await registerUser()
    const { body: memo } = await createMemo(token)

    const res = await request(app)
      .delete(`/api/memos/${memo.id}`)
      .set(bearer(token))
    expect(res.status).toBe(204)
  })

  it('returns 404 for a malformed id', async () => {
    const token = await registerUser()
    const res = await request(app)
      .delete('/api/memos/not-a-uuid')
      .set(bearer(token))
    expect(res.status).toBe(404)
  })
})

describe('ownership isolation', () => {
  it("does not show user A's memos to user B", async () => {
    const a = await registerUser('a@example.com')
    const b = await registerUser('b@example.com')
    await createMemo(a)

    const res = await request(app).get('/api/memos').set(bearer(b))
    expect(res.body).toEqual([])
  })

  it("blocks user B from updating user A's memo", async () => {
    const a = await registerUser('a@example.com')
    const b = await registerUser('b@example.com')
    const { body: memo } = await createMemo(a)

    const res = await request(app)
      .put(`/api/memos/${memo.id}`)
      .set(bearer(b))
      .send({ title: 'hacked', body: 'hacked' })
    expect(res.status).toBe(404)

    const list = await request(app).get('/api/memos').set(bearer(a))
    expect(list.body[0].title).toBe('Title')
  })

  it("blocks user B from deleting user A's memo", async () => {
    const a = await registerUser('a@example.com')
    const b = await registerUser('b@example.com')
    const { body: memo } = await createMemo(a)

    const res = await request(app)
      .delete(`/api/memos/${memo.id}`)
      .set(bearer(b))
    expect(res.status).toBe(404)

    const list = await request(app).get('/api/memos').set(bearer(a))
    expect(list.body).toHaveLength(1)
  })
})
