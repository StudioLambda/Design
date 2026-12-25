// @vitest-environment node
import { describe, it } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'

const kinds = 'color|shadow|radius|inset|space|size|text|font|motion|blur|filter'

/**
 * Reads the stylesheets of the components, without comments and without
 * the drawings inside `url()`.
 */
function readStylesheets() {
  const folder = new URL('../components/', import.meta.url)

  return readdirSync(folder)
    .filter((file) => file.endsWith('.css'))
    .map(function (file) {
      const source = readFileSync(new URL(file, folder), 'utf8')

      return { file, css: source.replace(/\/\*.*?\*\/|url\(".*?"\)/gs, '') }
    })
}

describe('tokens', function () {
  it('has every token that a component uses', function ({ expect }) {
    // A name that is gone is no error in CSS: the declaration only stops working.
    const tokens = readFileSync(new URL('tokens.css', import.meta.url), 'utf8')
    const names = new Set(Array.from(tokens.matchAll(/(--λ-[\w-]+):/g), ([, name]) => name))

    const missing = readStylesheets().flatMap(({ file, css }) =>
      Array.from(css.matchAll(new RegExp(`var\\((--λ-(?:${kinds})-[\\w-]+)`, 'g')))
        .filter(([, name]) => !names.has(name))
        .map(([, name]) => `${file}: ${name}`)
    )

    expect(missing).toEqual([])
  })

  it('is the only place with a color', function ({ expect }) {
    // The picker draws the colors themselves, and a mask reads only the opacity.
    const raw = readStylesheets()
      .filter(({ file }) => file !== 'ColorPicker.module.css')
      .flatMap(({ file, css }) =>
        Array.from(css.matchAll(/([\w-]+):\s*([^;{}]+);/g))
          .filter(([, name]) => name !== undefined && !name.includes('mask'))
          .filter(([, , value = '']) => /#[\da-f]{3,8}\b|\b(?:rgb|hsl|oklch)a?\(/i.test(value))
          .map(([declaration]) => `${file}: ${declaration}`)
      )

    expect(raw).toEqual([])
  })
})
