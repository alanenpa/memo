import { execSync } from 'node:child_process'

export default function setup() {
  const url = process.env.DATABASE_URL ?? ''
  if (!/_test(\?|$)/.test(url)) {
    throw new Error(
      'Refusing to run: DATABASE_URL does not point at a *_test database'
    )
  }
  execSync('npx prisma migrate deploy', { stdio: 'inherit' })
}
