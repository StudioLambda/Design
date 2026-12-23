'use client'

import { useState } from 'react'
import { Table, TableRows, TableSort, type TableOrder } from '@studiolambda/design'

const towns = [
  { name: 'Barcelona', height: 9 },
  { name: 'Girona', height: 75 },
  { name: 'Vic', height: 484 },
]

export function TableServer() {
  const [sort, setSort] = useState<TableOrder>({ by: 'name', direction: 'ascending' })

  // Stands in for a request that answers with the rows in the new order.
  async function load(next: TableOrder) {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setSort(next)
  }

  const rows = towns.map(({ name, height }) => ({
    id: name,
    cells: (
      <>
        <th scope="row">{name}</th>
        <td data-numeric>{height}</td>
      </>
    ),
  }))

  return (
    <Table
      caption="Towns"
      style={{ width: '100%' }}
      rows={sort.direction === 'ascending' ? rows : rows.toReversed()}
      sort={sort}
      sortAction={load}>
      <thead>
        <tr>
          <TableSort by="name">Name</TableSort>
          <TableSort by="height" data-numeric>
            Metres above the sea
          </TableSort>
        </tr>
      </thead>
      <TableRows />
    </Table>
  )
}
