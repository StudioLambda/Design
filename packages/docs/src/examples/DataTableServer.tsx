'use client'

import { useState } from 'react'
import { DataTable, type DataTableSort } from '@studiolambda/design'

const towns = [
  { id: 'bcn', cells: { name: 'Barcelona', height: 9 } },
  { id: 'gir', cells: { name: 'Girona', height: 75 } },
  { id: 'vic', cells: { name: 'Vic', height: 484 } },
]

export function DataTableServer() {
  const [sort, setSort] = useState<DataTableSort>({ key: 'name', direction: 'ascending' })
  const rows = towns

  // Stands in for a request that answers with the rows in the new order.
  async function load(next: DataTableSort) {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setSort(next)
  }

  return (
    <DataTable
      style={{ width: '100%' }}
      caption="Towns"
      columns={[
        { key: 'name', title: 'Name', sortable: true },
        { key: 'height', title: 'Metres above the sea', sortable: true, numeric: true },
      ]}
      rows={sort.direction === 'ascending' ? rows : [...rows].reverse()}
      sort={sort}
      sortAction={load}
    />
  )
}
