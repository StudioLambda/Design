import { globSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL, URL } from 'node:url'
import { defineConfig, preprocessCSS, type Alias, type Plugin, type ResolvedConfig } from 'vite'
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
  { find: /^@studiolambda\/design\/styles\.css$/, replacement: `${source}/styles/source.css` },
  { find: /^design:(.*)/, replacement: `${design}/$1` },
]

/**
 * Matches the import of the styles of a component.
 */
const styleImport = /^import (\w+) from '(\.\/\w+\.module\.css)'$/gm

/**
 * Matches an import from the library, and an export of its index.
 */
const libraryImport = /^import \{([^}]*)\} from '@studiolambda\/design'$/gm
const libraryExport = /^export \{([^}]*)\} from '([^']*)'$/gm

/**
 * Lists the names between the braces of an import or export.
 */
function toNames(list: string) {
  return list
    .split(',')
    .map((name) => name.trim())
    .filter((name) => name !== '')
}

/**
 * Joins the styles of the library into one stylesheet during development,
 * as the published file does, and writes the class names of a component
 * into its script. Otherwise the browser loads the styles of each
 * component on their own, and twice for a client component.
 */
function joinStyles(): Plugin {
  const stylesheet = `${source}/styles/source.css`
  let config: ResolvedConfig

  async function process(file: string) {
    return preprocessCSS(await readFile(file, 'utf8'), file, config)
  }

  return {
    name: 'docs:join-styles',
    apply: 'serve',
    enforce: 'pre',
    // Without a hash of the content, an edit of the styles keeps the names.
    config: () => ({ css: { modules: { generateScopedName: '[name]_[local]' } } }),
    configResolved(resolved) {
      config = resolved
    },
    async load(id) {
      const [file] = id.split('?')

      if (file !== stylesheet) {
        return
      }

      const files = [
        `${design}/styles/index.css`,
        ...globSync(`${design}/components/*.module.css`).sort(),
      ]

      files.forEach((file) => this.addWatchFile(file))

      const styles = await Promise.all(files.map(process))

      return styles.map(({ code }) => code).join('\n')
    },
    async transform(code, id) {
      if (!id.startsWith(design)) {
        return
      }

      for (const [line, name, path = ''] of code.matchAll(styleImport)) {
        const file = resolve(dirname(id), path)
        const { modules } = await process(file)

        code = code.replace(line, `const ${name} = ${JSON.stringify(modules)}`)
      }

      return code
    },
    hotUpdate({ file, modules }) {
      const component = file.replace(/\.module\.css$/, '.tsx')

      // The names are in the script, so a new one has to reach it.
      if (component !== file && file.startsWith(design)) {
        return [...modules, ...(this.environment.moduleGraph.getModulesByFile(component) ?? [])]
      }

      return modules
    },
  }
}

/**
 * Imports each component from its own file during development, not from
 * the index of the library. Nothing drops unused modules there, so a
 * page with one interactive example would load every component.
 */
function skipIndex(): Plugin {
  return {
    name: 'docs:skip-index',
    apply: 'serve',
    enforce: 'pre',
    async transform(code, id) {
      if (!id.startsWith(source) || !code.includes(`'@studiolambda/design'`)) {
        return
      }

      const index = await readFile(`${design}/index.ts`, 'utf8')
      const files = new Map<string, string>()

      for (const [, names = '', file = ''] of index.matchAll(libraryExport)) {
        toNames(names).forEach((name) => files.set(name, file))
      }

      return code.replace(libraryImport, function (_line, names: string) {
        return toNames(names)
          .map((name) => `import { ${name} } from '${files.get(name)}'`)
          .join('; ')
      })
    },
  }
}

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
      joinStyles(),
      skipIndex(),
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
    environments: {
      client: {
        optimizeDeps: {
          // Found on a later page, these would reload it.
          include: ['lucide-react', 'motion/react', 'react-dom', 'react/compiler-runtime'],
        },
      },
    },
    build: {
      cssTarget: 'esnext',
    },
  }
})
