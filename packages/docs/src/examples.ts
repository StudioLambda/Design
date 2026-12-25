import { type ComponentType } from 'react'

const modules = import.meta.glob<Record<string, ComponentType>>(
  ['./examples/*.tsx', './recipes/*.tsx'],
  { eager: true }
)

const sources = import.meta.glob<string>(['./examples/*.tsx', './recipes/*.tsx'], {
  eager: true,
  query: '?raw',
  import: 'default',
})

/**
 * Finds an example by name. The component and its code come from the
 * same file, so the code on the page is always the code that runs.
 *
 * @param name - Name of the file, and of its export.
 * @param folder - Where the file is. Defaults to `examples`.
 * @returns The component, its source and the name of its file.
 *
 * @example
 * const { Preview, code } = getExample('ButtonPreview')
 */
export function getExample(name: string, folder: 'examples' | 'recipes' = 'examples') {
  const path = `./${folder}/${name}.tsx`
  const Preview = modules[path]?.[name]
  const code = sources[path]

  if (Preview === undefined || code === undefined) {
    throw new Error(`getExample requires ${folder}/${name}.tsx to export ${name}`)
  }

  return { Preview, code: code.trim(), file: `${name}.tsx` }
}

const posters = import.meta.glob<Record<string, ComponentType>>('./posters/*.tsx', {
  eager: true,
})

/**
 * Finds what the gallery shows for a component: its poster, or its
 * example when it has none. Nothing in the gallery can be used, so a poster draws open what an
 * example opens on a press, and makes small what needs more room.
 *
 * @param name - Name of the example. A poster has the same one, in `posters/`.
 * @returns The component to show.
 *
 * @example
 * const { Preview } = getPoster('MenuPreview')
 */
export function getPoster(name: string) {
  return { Preview: posters[`./posters/${name}.tsx`]?.[name] ?? getExample(name).Preview }
}

const siteModules = import.meta.glob<Record<string, ComponentType>>('./sites/*/*.tsx', {
  eager: true,
})

const siteSources = import.meta.glob<string>('./sites/*/*.{ts,tsx}', {
  eager: true,
  query: '?raw',
  import: 'default',
})

/**
 * Finds an example site, and the source of every file in its folder.
 *
 * @param folder - Its folder in `sites/`.
 * @param name - Name of the file with the whole page, and of its export.
 * @returns The page, and its files with that one first.
 *
 * @example
 * const { Preview, files } = getSite('landing', 'Landing')
 */
export function getSite(folder: string, name: string) {
  const path = `./sites/${folder}/`
  const Preview = siteModules[`${path}${name}.tsx`]?.[name]

  if (Preview === undefined) {
    throw new Error(`getSite requires sites/${folder}/${name}.tsx to export ${name}`)
  }

  const files = Object.entries(siteSources)
    .filter(([file]) => file.startsWith(path))
    .map(([file, code]) => ({ file: file.slice(path.length), code: code.trim() }))
    .toSorted((a, b) => Number(b.file === `${name}.tsx`) - Number(a.file === `${name}.tsx`))

  return { Preview, files }
}
