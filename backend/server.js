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

app.get('/api/memos', (req, res) => {
  res.json(memos)
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})