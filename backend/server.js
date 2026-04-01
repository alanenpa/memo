import express from "express";

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/api/', (req, res) => {
  res.json({ message: 'hello world'})
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})