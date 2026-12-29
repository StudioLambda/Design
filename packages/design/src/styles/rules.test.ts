// @vitest-environment node
import { globSync, readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, it } from 'vitest'

const folder = fileURLToPath(new URL('../components/', import.meta.url))

/**
 * Every stylesheet of a component, without its comments.
 */
const sheets = globSync(`${folder}*.module.css`).map((file) => ({
  name: basename(file, '.module.css'),
  css: readFileSync(file, 'utf8').replaceAll(/\/\*[\s\S]*?\*\//g, ''),
}))

/**
 * Lists the stylesheets that match a pattern.
 */
function findSheets(pattern: RegExp) {
  return sheets.filter(({ css }) => pattern.test(css)).map(({ name }) => name)
}

/**
 * Whether a stylesheet has a hover that a touch screen would keep after a tap.
 */
function hasLooseHover(css: string) {
  const around: string[] = []
  let start = 0

  for (const { 0: mark, index } of css.matchAll(/[{};]/g)) {
    const text = css.slice(start, index)

    start = index + 1

    if (mark === '{') {
      if (text.includes(':hover') && !around.some((outer) => outer.includes('(hover: hover)'))) {
        return true
      }

      around.push(text)
    } else if (mark === '}') {
      around.pop()
    }
  }

  return false
}

describe('the stylesheets of the components', function () {
  it('are all in the layer that apps can win over', function ({ expect }) {
    const outside = sheets.filter(({ css }) => !css.includes('@layer λ.components {'))

    expect(outside.map(({ name }) => name)).toEqual([])
  })

  it('never need important', function ({ expect }) {
    expect(findSheets(/!important/)).toEqual([])
  })

  it('name what they animate, and never start slowly', function ({ expect }) {
    expect(findSheets(/transition(?:-property)?:\s*all\b/)).toEqual([])
    expect(findSheets(/\bease-in\b(?!-out)/)).toEqual([])
  })

  it('never grow from nothing', function ({ expect }) {
    expect(findSheets(/(?:scale:\s*0|scale\(0\))\s*[;}]/)).toEqual([])
  })

  it('leave movement out for those who ask for less', function ({ expect }) {
    const moves = /transition:[^;]*\b(?:translate|scale|rotate|transform|height|block-size)\b/
    const still = sheets.filter(
      ({ css }) => moves.test(css) && !css.includes('prefers-reduced-motion')
    )

    expect(still.map(({ name }) => name)).toEqual([])
  })

  it('follow the direction of the text', function ({ expect }) {
    const css = /(?:(?:margin|padding|border)-(?:left|right)|text-align:\s*(?:left|right))\b/

    expect(findSheets(css)).toEqual([])
  })

  it('keep their hover from touch screens', function ({ expect }) {
    // A tap on a Chart shows its numbers. The fill of a Table needs an anchor that only a
    // pointer gives. The others only ask for the hover to undo or to time something.
    const allowed = ['Chart', 'Table', 'Pagination', 'Sidebar']
    const loose = sheets.filter(({ name, css }) => hasLooseHover(css) && !allowed.includes(name))

    expect(loose.map(({ name }) => name)).toEqual([])
  })
})
