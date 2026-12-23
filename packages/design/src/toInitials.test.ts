import { describe, it } from 'vitest'
import { toInitials } from 'design:toInitials'

describe('toInitials', function () {
  it('takes the first and the last word', function ({ expect }) {
    expect(toInitials('  ana  puig serra ')).toBe('A\u200CS')
    expect(toInitials('Ona')).toBe('O')
  })

  it('takes whole characters in any script', function ({ expect }) {
    expect(toInitials('山田太郎')).toBe('山')
    expect(toInitials('E\u0301lia Vidal')).toBe('E\u0301\u200CV')
    expect(toInitials('किरण राव')).toBe('कि\u200Cरा')
    expect(toInitials('ليلى حداد')).toBe('ل\u200Cح')
  })

  it('skips punctuation and emoji', function ({ expect }) {
    expect(toInitials('(Ana) 🚀 Puig 🎉')).toBe('A\u200CP')
    expect(toInitials(' 🚀 ')).toBe('')
  })
})
