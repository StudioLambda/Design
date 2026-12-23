'use client'

import { useState } from 'react'
import { Badge, DataTable } from '@studiolambda/design'

const files = [
  { id: 'a', name: 'Annual report', state: 'Final', size: 2400 },
  { id: 'b', name: 'Brand photos', state: 'Draft', size: 18200 },
  { id: 'c', name: 'Contract 2', state: 'Final', size: 310 },
  { id: 'd', name: 'Contract 10', state: 'Draft', size: 295 },
]

export function DataTableActions() {
  const [hidden, setHidden] = useState<readonly string[]>([])

  async function hide(ids: readonly string[]) {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setHidden([...hidden, ...ids])
  }

  return (
    <DataTable
      style={{ width: '100%' }}
      caption="Files"
      columns={[
        { key: 'name', title: 'Name', sortable: true },
        { key: 'state', title: 'State', sortable: true },
        { key: 'size', title: 'Size in kB', sortable: true, numeric: true },
      ]}
      rows={files
        .filter(({ id }) => !hidden.includes(id))
        .map(({ id, name, state, size }) => ({
          id,
          cells: { name, state: <Badge>{state}</Badge>, size },
          sortValues: { state },
        }))}
      sort={{ key: 'name', direction: 'ascending' }}
      bulkActions={[
        { label: 'Archive', action: hide },
        { label: 'Delete', action: hide, variant: 'danger' },
      ]}
      emptyLabel="No files left"
    />
  )
}
