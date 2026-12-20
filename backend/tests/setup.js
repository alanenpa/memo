import { afterAll, beforeEach } from 'vitest'
import prisma from '../prisma.js'

beforeEach(async () => {
  await prisma.memo.deleteMany()
  await prisma.user.deleteMany()
})

afterAll(() => prisma.$disconnect())
