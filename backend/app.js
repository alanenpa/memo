import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import helmet from 'helmet'
import prisma from './prisma.js'
import errorHandler from './middleware/errorHandler.js'

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) throw new Error('JWT_SECRET is not set')

const app = express()
app.use(helmet())
app.use(express.json())

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skip: () => process.env.NODE_ENV === 'test',
  message: { error: 'Too many attempts. Try again in 15 minutes.' },
})

const registerSchema = z.object({
  email: z.email(),
  password: z.string().min(6, 'Password must be at least 6 characters').max(72),
})

const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
})

const memoSchema = z
  .object({
    title: z.string().max(1000),
    body: z.string().max(50000),
  })
  .refine((memo) => memo.title.trim() || memo.body.trim(), {
    message: 'Memo needs a title or a body',
  })

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success)
    return res.status(400).json({ error: result.error.issues[0].message })
  req.body = result.data
  next()
}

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

app.post('/api/memos', authenticate, validate(memoSchema), async (req, res) => {
  const { title, body } = req.body
  const memo = await prisma.memo.create({
    data: { title, body, userId: req.userId },
  })
  res.status(201).json(memo)
})

app.put(
  '/api/memos/:id',
  authenticate,
  validate(memoSchema),
  async (req, res) => {
    const { title, body } = req.body
    const memo = await prisma.memo.update({
      where: { id: req.params.id, userId: req.userId },
      data: { title, body },
    })
    res.json(memo)
  }
)

app.delete('/api/memos/:id', authenticate, async (req, res) => {
  await prisma.memo.delete({
    where: { id: req.params.id, userId: req.userId },
  })
  res.status(204).send()
})

app.post(
  '/api/auth/register',
  authLimiter,
  validate(registerSchema),
  async (req, res) => {
    const { email, password } = req.body
    const hashed = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { email, password: hashed },
    })
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.status(201).json({ token })
  }
)

app.post(
  '/api/auth/login',
  authLimiter,
  validate(loginSchema),
  async (req, res) => {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email } })

    if (!user) return res.status(401).json({ error: 'invalid credentials' })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(401).json({ error: 'invalid credentials' })

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token })
  }
)

app.use(errorHandler)

export default app
