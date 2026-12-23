import { globSync, readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

const source = fileURLToPath(new URL('./src', import.meta.url))

/**
 * The files React Compiler may touch. Its output calls a runtime that
 * throws in a server component, so shared components stay as written.
 */
const clientFiles = globSync(`${source}/**/*.{ts,tsx}`).filter(function (file) {
  return readFileSync(file, 'utf8').startsWith(`'use client'`)
})

export default defineConfig({
  resolve: {
    alias: [{ find: /^design:(.*)/, replacement: `${source}/$1` }],
  },
  plugins: [
    react({ include: clientFiles, compiler: { reportDiagnostics: true } }),
    dts({
      include: ['src'],
      exclude: ['**/*.test.*', '**/test-helpers.ts'],
      // Node resolution finds no types without the extension.
      beforeWriteFile: (_path, content) => ({
        content: content.replace(/(['"])(\.{1,2}\/[^'"]+)\1/g, '$1$2.js$1'),
      }),
    }),
  ],
  build: {
    sourcemap: true,
    cssCodeSplit: false,
    // The default target rewrites `light-dark()`, which breaks forced themes.
    cssTarget: 'esnext',
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: [/^(react|react-dom|motion)(\/.*)?$/],
      output: {
        // `'use client'` applies to a file, so files must stay separate.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
  test: {
    environment: 'happy-dom',
    setupFiles: './setupTests.ts',
  },
})
