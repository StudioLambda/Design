'use client'

import { useState } from 'react'
import { Table } from '@studiolambda/design'

const planets = [
  { name: 'Mercury', diameter: 4879 },
  { name: 'Venus', diameter: 12104 },
  { name: 'Earth', diameter: 12756 },
  { name: 'Mars', diameter: 6792 },
]

export function TableSorting() {
  const [{ column, direction }, setSort] = useState({ column: 'diameter', direction: 'descending' })

  const ascending = planets.toSorted((a, b) =>
    column === 'name' ? a.name.localeCompare(b.name) : a.diameter - b.diameter
  )

  const rows = direction === 'ascending' ? ascending : ascending.toReversed()

  function getSort(name: string) {
    return name === column ? (direction as 'ascending' | 'descending') : 'none'
  }

  function sortBy(name: string) {
    setSort({
      column: name,
      direction: getSort(name) === 'ascending' ? 'descending' : 'ascending',
    })
  }

  return (
    <Table caption="Inner planets">
      <thead>
        <tr>
          <th scope="col" aria-sort={getSort('name')}>
            <button type="button" onClick={() => sortBy('name')}>
              Name
            </button>
          </th>
          <th scope="col" data-numeric aria-sort={getSort('diameter')}>
            <button type="button" onClick={() => sortBy('diameter')}>
              Diameter, km
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, diameter }) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td data-numeric>{diameter.toLocaleString('en')}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
