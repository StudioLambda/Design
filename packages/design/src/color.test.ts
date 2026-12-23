import { describe, it } from 'vitest'
import { hexToHsv, hsvToHex, parseHex } from 'design:color'

describe('color', function () {
  it('reads what people type', function ({ expect }) {
    expect(parseHex(' F80 ')).toBe('#ff8800')
    expect(parseHex('#12aBcD')).toBe('#12abcd')
    expect(parseHex('#12')).toBeUndefined()
    expect(parseHex('red')).toBeUndefined()
  })

  it('goes to hue, saturation and brightness and back', function ({ expect }) {
    for (const hex of [
      '#000000',
      '#ffffff',
      '#808080',
      '#ff0000',
      '#12abcd',
      '#c0ffee',
      '#a1032f',
    ]) {
      expect(hsvToHex(hexToHsv(hex))).toBe(hex)
    }
  })
})
