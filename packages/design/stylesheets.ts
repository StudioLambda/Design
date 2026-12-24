import { readdir, readFile, writeFile } from 'node:fs/promises'
import { basename, dirname, join, relative, resolve } from 'node:path'

/**
 * Matches what a built module imports from another file of the library.
 */
const localImport = /(?:from|import)\s*"(\.[^"]+)"/g

/**
 * Starts every file of a component. A bundler keeps the last of several
 * equal imports, so without it the components could come before the base.
 */
const layers = '@layer λ.tokens, λ.base, λ.components;\n'

/**
 * Lists the stylesheets that a built module needs, each one after those of
 * the components inside it, so that a component can restyle its parts.
 */
async function findStyles(file: string, visited = new Set<string>()): Promise<string[]> {
  if (visited.has(file)) {
    return []
  }

  visited.add(file)

  // The class names of a component are in a module beside its stylesheet.
  if (file.endsWith('.module.css.js')) {
    return [file.replace(/\.module\.css\.js$/, '.css')]
  }

  const code = await readFile(file, 'utf8')
  const styles: string[] = []

  for (const [, path = ''] of code.matchAll(localImport)) {
    styles.push(...(await findStyles(resolve(dirname(file), path), visited)))
  }

  return styles
}

/**
 * Writes `styles.css`, with the styles of the whole library, and one file in
 * `styles` for each component, with those that it needs and no others.
 *
 * The files of the components only import, so an app that uses several of
 * them gets the shared styles once. Which of them comes first is up to the
 * bundler, so a component that restyles another needs the stronger selector.
 */
export async function writeStylesheets(output: string) {
  const base = join(output, 'styles/index.css')
  const styles = await findStyles(join(output, 'index.js'))
  const contents = await Promise.all([base, ...styles].map((file) => readFile(file, 'utf8')))

  await writeFile(join(output, 'styles.css'), contents.map((css) => css.trim()).join('\n'))

  const directory = join(output, 'styles')
  const components = (await readdir(join(output, 'components'))).filter((name) =>
    /^[A-Z]\w+\.js$/.test(name)
  )

  for (const component of components) {
    const files = [base, ...(await findStyles(join(output, 'components', component)))]
    const imports = files.map((file) => `@import './${relative(directory, file)}';\n`)

    await writeFile(
      join(directory, `${basename(component, '.js')}.css`),
      layers + imports.join('').replaceAll(`'./../`, `'../`)
    )
  }
}
