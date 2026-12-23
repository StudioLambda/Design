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
  const [isDescending, setIsDescending] = useState(true)
  const rows = planets.toSorted((a, b) =>
    isDescending ? b.diameter - a.diameter : a.diameter - b.diameter
  )

  return (
    <Table caption="Inner planets">
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col" data-numeric aria-sort={isDescending ? 'descending' : 'ascending'}>
            <button type="button" onClick={() => setIsDescending(!isDescending)}>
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
