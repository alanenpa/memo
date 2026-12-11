import express from 'express'
import 'dotenv/config'

const app = express()
const PORT = 3000

import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const JWT_SECRET = process.env.JWT_SECRET

import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

app.use(express.json())

const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) return res.status(401).json({ error: 'No token provided' })

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ error: 'Invalid or expired token' })
    req.userId = decoded.userId
    next()
  })
}

app.get('/api/memos', authenticate, async (req, res) => {
  const memos = await prisma.memo.findMany({
    where: { userId: req.userId },
    orderBy: { updatedAt: 'desc' },
  })
  res.json(memos)
})

app.post('/api/memos', authenticate, async (req, res) => {
  const { title, body } = req.body
  const memo = await prisma.memo.create({
    data: { title, body, userId: req.userId },
  })
  res.status(201).json(memo)
})

app.put('/api/memos/:id', authenticate, async (req, res) => {
  const { title, body } = req.body
  const memo = await prisma.memo.update({
    where: { id: req.params.id, userId: req.userId },
    data: { title, body },
  })
  res.json(memo)
})

app.delete('/api/memos/:id', authenticate, async (req, res) => {
  await prisma.memo.delete({
    where: { id: req.params.id, userId: req.userId },
  })
  res.status(204).send()
})

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body
  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { email, password: hashed },
  })
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
  res.status(201).json({ token })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })

  if (!user) return res.status(401).json({ error: 'user not found' })

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ error: 'invalid credentials' })

  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

app.use((err, req, res, next) => {
  if (err.code === 'P2025') return res.status(404).json({ error: 'Not found' })
  if (err.code === 'P2023') return res.status(404).json({ error: 'Not found' })
  if (err.code === 'P2002')
    return res.status(409).json({ error: 'Already exists' })
  console.error(err)
  res.status(500).json({
    error: 'Server error',
    ...(process.env.NODE_ENV !== 'production' && {
      detail: err.message,
      stack: err.stack,
    }),
  })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
