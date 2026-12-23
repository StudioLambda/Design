import { defineConfig } from 'tsdown'
import { compiler } from './compiler.ts'

export default defineConfig({
  entry: 'src/index.ts',
  platform: 'neutral',
  // `'use client'` applies to a file, so files must stay separate.
  unbundle: true,
  sourcemap: true,
  // Files stay separate, so the directives do as well.
  checks: { moduleLevelDirective: false },
  plugins: [compiler],
  css: {
    splitting: false,
    fileName: 'styles.css',
    minify: true,
    // The default target rewrites `light-dark()`, which breaks forced themes.
    target: false,
  },
})
