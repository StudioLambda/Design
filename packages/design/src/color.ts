/**
 * A color as a person picks one: `hue` in degrees from 0 to 360, and
 * `saturation` and `brightness` from 0 to 1.
 */
export interface Hsv {
  /**
   * Place on the color wheel, where 0 is red.
   */
  readonly hue: number

  /**
   * From grey to the pure color.
   */
  readonly saturation: number

  /**
   * From black to the full color.
   */
  readonly brightness: number
}

/**
 * Reads a color that someone typed.
 *
 * @param text - Three or six hexadecimal digits, with or without `#`.
 * @returns The color as `#rrggbb` in lower case, or `undefined`.
 *
 * @example
 * parseHex('F80') // '#ff8800'
 */
export function parseHex(text: string) {
  const digits = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(text.trim())?.[1]?.toLowerCase()

  if (digits === undefined) {
    return undefined
  }

  return `#${digits.length === 3 ? [...digits].map((digit) => digit + digit).join('') : digits}`
}

/**
 * Turns a color into its hue, saturation and brightness. A grey has no
 * hue, and gets 0.
 *
 * @param hex - The color as `#rrggbb`.
 * @returns The three parts.
 *
 * @example
 * hexToHsv('#ff0000') // { hue: 0, saturation: 1, brightness: 1 }
 */
export function hexToHsv(hex: string): Hsv {
  const [red, green, blue] = [1, 3, 5].map(
    (start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255
  ) as [number, number, number]

  const brightness = Math.max(red, green, blue)
  const chroma = brightness - Math.min(red, green, blue)

  if (chroma === 0) {
    return { hue: 0, saturation: 0, brightness }
  }

  const sector =
    brightness === red
      ? ((green - blue) / chroma + 6) % 6
      : brightness === green
        ? (blue - red) / chroma + 2
        : (red - green) / chroma + 4

  return { hue: sector * 60, saturation: chroma / brightness, brightness }
}

/**
 * Turns hue, saturation and brightness into a color.
 *
 * @param color - The three parts.
 * @returns The color as `#rrggbb`.
 *
 * @example
 * hsvToHex({ hue: 0, saturation: 1, brightness: 1 }) // '#ff0000'
 */
export function hsvToHex({ hue, saturation, brightness }: Hsv) {
  const channels = [5, 3, 1].map(function (offset) {
    const position = (offset + hue / 60) % 6
    const channel = brightness * (1 - saturation * Math.max(0, Math.min(position, 4 - position, 1)))

    return Math.round(channel * 255)
      .toString(16)
      .padStart(2, '0')
  })

  return `#${channels.join('')}`
}
