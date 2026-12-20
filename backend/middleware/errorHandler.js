export default function errorHandler(err, req, res, next) {
  if (err.code === 'P2025') return res.status(404).json({ error: 'Not found' })
  if (err.code === 'P2023' || err.code === 'P2007')
    return res.status(404).json({ error: 'Not found' })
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
}
