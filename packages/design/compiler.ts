import { globSync, readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'

const source = fileURLToPath(new URL('./src', import.meta.url))

/**
 * The files React Compiler may touch. Its output calls a runtime that
 * throws in a server component, so shared components stay as written.
 */
const clientFiles = globSync(`${source}/**/*.{ts,tsx}`).filter(function (file) {
  return readFileSync(file, 'utf8').startsWith(`'use client'`)
})

/**
 * Runs React Compiler on the client components, for the build and for the
 * tests, so that the tests run what is published.
 */
export const compiler = react({
  include: clientFiles,
  compiler: { reportDiagnostics: true },
})
