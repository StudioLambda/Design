import { defineConfig } from 'vitest/config'
import { compiler } from './compiler.ts'

export default defineConfig({
  // Finds `design:` through the paths in tsconfig.json.
  resolve: { tsconfigPaths: true },
  plugins: [compiler],
  test: {
    environment: 'happy-dom',
    setupFiles: './setupTests.ts',
  },
})
