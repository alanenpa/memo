import express from "express"
import 'dotenv/config'

const app = express()
const PORT = 3000

import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const JWT_SECRET = process.env.JWT_SECRET

import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import { PrismaClient } from "@prisma/client"

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" })
const prisma = new PrismaClient({ adapter })

app.use(express.json())

app.get('/api/memos', async (req, res) => {
  const memos = await prisma.memo.findMany()
  res.json(memos)
})

app.post('/api/memos', async (req, res) => {
  const { title, body } = req.body
  const memo = await prisma.memo.create({
    data: { title, body }
  })
  res.status(201).json(memo)
})

app.put('/api/memos/:id', async (req, res) => {
  const { title, body } = req.body
  const memo = await prisma.memo.update({
    where: { id: parseInt(req.params.id)},
    data: { title, body }
  })
  res.json(memo)
})

app.delete('/api/memos/:id', async (req, res) => {
  await prisma.memo.delete({
    where: { id: parseInt(req.params.id) }
  })
  res.status(204).send()
})

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body
  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: { email, password: hashed }
  })
  res.status(201).json({ id: user.id, email: user.email })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email }})

  if (!user) return res.status(401).json({ error: 'user not found' })
  
  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ error: 'invalid credentials' })

  const token = jwt.sign({ userId: user.id }, JWT_SECRET)
  res.json({ token })  
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})