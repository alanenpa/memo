import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseEnv } from 'node:util'

const file = resolve(import.meta.dirname, '../backend/.env.test')
export const testEnv = parseEnv(readFileSync(file, 'utf8'))

// Same safety guard as the backend tests: never touch a non-test database
if (!/_test(\?|$)/.test(testEnv.DATABASE_URL ?? '')) {
  throw new Error(
    'Refusing to run: DATABASE_URL in backend/.env.test must point at a *_test database'
  )
}
