import { Table, TableRows, TableSort } from '@studiolambda/design'

const invoices = [
  { id: '104', client: 'Forn Baluard', due: '12 January', date: '2027-01-12', total: 1240 },
  { id: '103', client: 'Llibreria Ona', due: '28 December', date: '2026-12-28', total: 380 },
  { id: '102', client: 'Cinema Truffaut', due: '3 February', date: '2027-02-03', total: 2900 },
]

export function TableSorting() {
  return (
    <Table
      caption="Invoices"
      style={{ width: '100%' }}
      rows={invoices.map(({ id, client, due, date, total }) => ({
        id,
        cells: (
          <>
            <th scope="row">{client}</th>
            <td>{due}</td>
            <td data-numeric>€{total.toLocaleString('en')}</td>
          </>
        ),
        sortValues: { client, date, total },
      }))}>
      <thead>
        <tr>
          <TableSort by="client">Client</TableSort>
          <TableSort by="date">Due</TableSort>
          <TableSort by="total" data-numeric>
            Total
          </TableSort>
        </tr>
      </thead>
      <TableRows />
    </Table>
  )
}
