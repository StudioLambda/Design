import { describe, it } from 'vitest'
import { isSameText, matchesText } from 'design:matchesText'

describe('matchesText', function () {
  it('ignores case and accents on both sides', function ({ expect }) {
    expect(matchesText('Àger', 'ager')).toBe(true)
    expect(matchesText('Ager', 'ÀGER')).toBe(true)
    expect(matchesText('A\u0300ger', '\u00c0ger')).toBe(true)
    expect(matchesText('Paral·lel', 'parallel')).toBe(true)
  })

  it('finds every word in any order', function ({ expect }) {
    expect(matchesText('Sant Martí', 'mar sant')).toBe(true)
    expect(matchesText('Sant Martí', 'sant pau')).toBe(false)
  })

  it('matches everything when only spaces were typed', function ({ expect }) {
    expect(matchesText('Gràcia', '')).toBe(true)
    expect(matchesText('Gràcia', '  ')).toBe(true)
  })

  it('tells a whole text from a part of it', function ({ expect }) {
    expect(isSameText('Gràcia', ' gracia ')).toBe(true)
    expect(isSameText('Gràcia', 'grac')).toBe(false)
  })
})
