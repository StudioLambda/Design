import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import { defineConfig, type Alias, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import rsc from '@vitejs/plugin-rsc'

const source = fileURLToPath(new URL('./src', import.meta.url))
const design = fileURLToPath(new URL('../design/src', import.meta.url))

/**
 * Points the design system at its source, so that an edit there shows
 * up at once in the dev server.
 */
const designSource: Alias[] = [
  { find: /^@studiolambda\/design$/, replacement: `${design}/index.ts` },
  { find: /^@studiolambda\/design\/styles\.css$/, replacement: `${source}/styles/source.ts` },
  { find: /^design:(.*)/, replacement: `${design}/$1` },
]

/**
 * Writes every page to a static file once all environments are built,
 * so the site can be hosted without a server.
 */
function prerender(): Plugin {
  return {
    name: 'docs:prerender',
    buildApp: {
      order: 'post',
      async handler({ environments }) {
        const { client, rsc } = environments
        const entry = resolve(rsc.config.root, rsc.config.build.outDir, 'index.js')
        const output = resolve(client.config.root, client.config.build.outDir)
        const { renderFiles }: typeof import('./src/entries/server') = await import(
          pathToFileURL(entry).href
        )

        for await (const { path, body } of renderFiles()) {
          const file = join(output, path)

          await mkdir(dirname(file), { recursive: true })
          await writeFile(file, body)
        }
      },
    },
  }
}

export default defineConfig(function ({ command }) {
  return {
    resolve: {
      alias: [
        { find: /^docs:(.*)/, replacement: `${source}/$1` },
        // The build uses the published files instead, which checks them.
        ...(command === 'serve' ? designSource : []),
      ],
    },
    plugins: [
      rsc({
        entries: {
          rsc: './src/entries/server.tsx',
          ssr: './src/entries/html.tsx',
          client: './src/entries/browser.tsx',
        },
      }),
      react({ compiler: { reportDiagnostics: true } }),
      prerender(),
    ],
    build: {
      cssTarget: 'esnext',
    },
  }
})
