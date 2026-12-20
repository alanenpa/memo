import { describe, it, expect, vi, afterEach } from 'vitest'
import errorHandler from '../../middleware/errorHandler.js'

const mockRes = () => ({
  status: vi.fn().mockReturnThis(),
  json: vi.fn().mockReturnThis(),
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
})

describe('errorHandler', () => {
  it.each([
    ['P2025', 404, 'Not found'],
    ['P2023', 404, 'Not found'],
    ['P2007', 404, 'Not found'],
    ['P2002', 409, 'Already exists'],
  ])('maps Prisma code %s to %i', (code, status, error) => {
    const res = mockRes()
    errorHandler({ code }, {}, res, vi.fn())
    expect(res.status).toHaveBeenCalledWith(status)
    expect(res.json).toHaveBeenCalledWith({ error })
  })

  it('returns 500 with details outside production', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {}) // keep output quiet
    const res = mockRes()
    errorHandler(new Error('boom'), {}, res, vi.fn())
    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: 'Server error', detail: 'boom' })
    )
  })

  it('hides details and stack traces in production', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubEnv('NODE_ENV', 'production')
    const res = mockRes()
    errorHandler(new Error('boom'), {}, res, vi.fn())
    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Server error' })
  })
})
