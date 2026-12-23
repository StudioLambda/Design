import { describe, it } from 'vitest'
import { toSpace, toVariables } from 'design:responsive'

describe('toVariables', function () {
  it('sets one value as the final one', function ({ expect }) {
    expect(toVariables('gap', 'small', toSpace)).toEqual({ '--_gap': 'var(--λ-space-small)' })
  })

  it('fills every width, so that none is inherited from around it', function ({ expect }) {
    expect(toVariables('columns', { base: 1, wide: 3 }, String)).toEqual({
      '--_columns-base': '1',
      '--_columns-medium': '1',
      '--_columns-wide': '3',
    })

    expect(toVariables('columns', { base: 1, medium: 2 }, String)).toEqual({
      '--_columns-base': '1',
      '--_columns-medium': '2',
      '--_columns-wide': '2',
    })
  })
})
