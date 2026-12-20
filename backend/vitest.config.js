import { defineConfig } from 'vitest/config'
import { config } from 'dotenv'

const { parsed } = config({ path: '.env.test', override: true, quiet: true })

export default defineConfig({
  test: {
    environment: 'node',
    env: parsed,
    globalSetup: './tests/globalSetup.js',
    setupFiles: ['./tests/setup.js'],
    fileParallelism: false,
  },
})
