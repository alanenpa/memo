import express from "express"
import items from "./items.js"

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/api/', (req, res) => {
  res.json({ message: 'hello world'})
})

// ENDPOINTS HERE

let memos = items
let idCounter = items.length + 1

app.get('/api/memos', (req, res) => {
  res.json(memos)
})

app.post('/api/memos', (req, res) => {
  const { title, body } = req.body
  const memo = { id: idCounter, title, body}
  memos.push(memo)
  res.status(201).json(memo)
  idCounter += 1
})

app.put('/api/memos/:id', (req, res) => {
  const index = memos.findIndex(m => m.id === parseInt(req.params.id))
  if (index === -1) return res.status(404).json({ error: 'Memo not found' })

  const { title, body } = req.body
  memos[index] = { ...memos[index], title, body }
  res.json(memos[index]) 
})

app.delete('/api/memos/:id', (req, res) => {
  const index = memos.findIndex(m => m.id === parseInt(req.params.id))
  console.log('here', index)
  if (index === -1) return res.status(404).json({ error: 'Memo not found' })

  memos.splice(index, 1)
  res.status(204).send()
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})