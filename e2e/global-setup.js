import { execSync } from 'node:child_process'
import { resolve } from 'node:path'
import { testEnv } from './env.js'

export default function globalSetup() {
  execSync('npx prisma migrate deploy', {
    cwd: resolve(import.meta.dirname, '../backend'),
    env: { ...process.env, ...testEnv },
    stdio: 'inherit',
  })
}
