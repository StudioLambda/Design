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
