import { describe, it } from 'vitest'
import { sortRows } from 'design:sortRows'

const rows = [
  { id: 'a', cells: { name: 'File 10', size: 5 } },
  { id: 'b', cells: { name: 'file 2' } },
  { id: 'c', cells: { name: 'Àlbum', size: 40 }, sortValues: { size: 1 } },
]

describe('sortRows', function () {
  it('sorts texts as a person would', function ({ expect }) {
    const sorted = sortRows(rows, { key: 'name', direction: 'ascending' }, 'en')

    expect(sorted.map((row) => row.id)).toEqual(['c', 'b', 'a'])
  })

  it('leaves rows without a value last in both directions', function ({ expect }) {
    const ascending = sortRows(rows, { key: 'size', direction: 'ascending' }, 'en')
    const descending = sortRows(rows, { key: 'size', direction: 'descending' }, 'en')

    expect(ascending.map((row) => row.id)).toEqual(['c', 'a', 'b'])
    expect(descending.map((row) => row.id)).toEqual(['a', 'c', 'b'])
  })
})
