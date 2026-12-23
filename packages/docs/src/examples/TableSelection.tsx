'use client'

import { useState } from 'react'
import {
  Badge,
  Item,
  Table,
  TableAction,
  TableBar,
  TableRows,
  TableSelect,
  TableSort,
} from '@studiolambda/design'

const files = [
  { id: 'a', name: 'Annual report', state: 'Final', size: 2400 },
  { id: 'b', name: 'Brand photos', state: 'Draft', size: 18200 },
  { id: 'c', name: 'Contract 2', state: 'Final', size: 310 },
  { id: 'd', name: 'Contract 10', state: 'Draft', size: 295 },
]

export function TableSelection() {
  const [hidden, setHidden] = useState<readonly string[]>([])

  async function hide(ids: readonly string[]) {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setHidden([...hidden, ...ids])
  }

  const rows = files
    .filter(({ id }) => !hidden.includes(id))
    .map(({ id, name, state, size }) => ({
      id,
      cells: (
        <>
          <TableSelect label={name} />
          <th scope="row">{name}</th>
          <td>
            <Badge>{state}</Badge>
          </td>
          <td data-numeric>{size}</td>
        </>
      ),
      sortValues: { name, state, size },
    }))

  return (
    <Table
      caption="Files"
      style={{ width: '100%' }}
      rows={rows}
      sort={{ by: 'name', direction: 'ascending' }}
      bar={
        <TableBar>
          <TableAction action={hide}>Archive</TableAction>
          <TableAction variant="danger" action={hide}>
            Delete
          </TableAction>
        </TableBar>
      }>
      <thead>
        <tr>
          <TableSelect label="Select all" />
          <TableSort by="name">Name</TableSort>
          <TableSort by="state">State</TableSort>
          <TableSort by="size" data-numeric>
            Size in kB
          </TableSort>
        </tr>
      </thead>
      <TableRows
        empty={
          <Item
            direction="column"
            title="No files left"
            description="What you archive or delete goes away from here."
          />
        }
      />
    </Table>
  )
}
