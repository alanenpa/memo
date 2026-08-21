import express from "express"

const app = express()
const PORT = 3000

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})