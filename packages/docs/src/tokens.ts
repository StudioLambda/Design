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
  source.matchAll(/\/\*\* (.+?) \*\/\s*(--λ-[\w-]+):\s*([^;]+);/gs),
  ([, use = '', name = '', value = '']) => ({
    name,
    // It is shown as plain text, where the quotes of code would only be noise.
    use: use.replaceAll('`', ''),
    value: value.replace(/\s+/g, ' '),
  })
)

/**
 * Lists the tokens of one kind, in the order of the stylesheet.
 *
 * @param kind - The word after `--λ-`, such as `color`.
 * @returns The tokens of that kind.
 *
 * @example
 * const colors = getTokens('color')
 */
export function getTokens(kind: string) {
  return tokens.filter((token) => token.name.startsWith(`--λ-${kind}-`))
}

/**
 * Splits a `light-dark()` value into its two colors.
 *
 * @param value - Value of a color token.
 * @returns The light and the dark color.
 *
 * @example
 * splitThemes('light-dark(#fff, #0e0e0e)') // ['#fff', '#0e0e0e']
 */
export function splitThemes(value: string) {
  const [, light = value, dark = value] = /^light-dark\((.+?\)|[^,]+), (.+)\)$/.exec(value) ?? []

  return [light, dark] as const
}
