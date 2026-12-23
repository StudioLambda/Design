import source from '../../design/src/styles/tokens.css?raw'

/**
 * A design token, as written in the stylesheet of the library.
 */
export interface Token {
  /**
   * Name of the custom property, with its leading dashes.
   */
  readonly name: string

  /**
   * Value as written, on one line.
   */
  readonly value: string

  /**
   * What the token is for, from the comment above it.
   */
  readonly use: string
}

const tokens: readonly Token[] = Array.from(
  source.matchAll(/\/\*\* (.+?) \*\/\s*(--eds-[\w-]+):\s*([^;]+);/gs),
  ([, use = '', name = '', value = '']) => ({ name, use, value: value.replace(/\s+/g, ' ') })
)

/**
 * Lists the tokens of one kind, in the order of the stylesheet.
 *
 * @param kind - The word after `--eds-`, such as `color`.
 * @returns The tokens of that kind.
 *
 * @example
 * const colors = getTokens('color')
 */
export function getTokens(kind: string) {
  return tokens.filter((token) => token.name.startsWith(`--eds-${kind}-`))
}

/**
 * Splits a `light-dark()` value into its two colors.
 *
 * @param value - Value of a color token.
 * @returns The light and the dark color.
 *
 * @example
 * splitThemes('light-dark(#fff, #151515)') // ['#fff', '#151515']
 */
export function splitThemes(value: string) {
  const [, light = value, dark = value] = /^light-dark\((.+?\)|[^,]+), (.+)\)$/.exec(value) ?? []

  return [light, dark] as const
}
