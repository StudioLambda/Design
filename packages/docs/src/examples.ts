import { type ComponentType } from 'react'

const modules = import.meta.glob<Record<string, ComponentType>>('./examples/*.tsx', {
  eager: true,
})

const sources = import.meta.glob<string>('./examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})

/**
 * Finds an example by name. The component and its code come from the
 * same file, so the code on the page is always the code that runs.
 *
 * @param name - Name of the file in `examples/`, and of its export.
 * @returns The component and its source.
 *
 * @example
 * const { Preview, code } = getExample('ButtonPreview')
 */
export function getExample(name: string) {
  const path = `./examples/${name}.tsx`
  const Preview = modules[path]?.[name]
  const code = sources[path]

  if (Preview === undefined || code === undefined) {
    throw new Error(`getExample requires examples/${name}.tsx to export ${name}`)
  }

  return { Preview, code: code.trim() }
}
