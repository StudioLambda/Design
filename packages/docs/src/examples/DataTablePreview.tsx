import { DataTable } from '@studiolambda/design'

export function DataTablePreview() {
  return (
    <DataTable
      style={{ width: 620, maxWidth: '100%' }}
      caption="Invoices"
      columns={[
        { key: 'client', title: 'Client', sortable: true },
        { key: 'due', title: 'Due', sortable: true },
        { key: 'total', title: 'Total', sortable: true, numeric: true },
      ]}
      rows={[
        {
          id: '104',
          cells: { client: 'Forn Baluard', due: '12 January', total: '€1,240' },
          sortValues: { due: '2027-01-12', total: 1240 },
        },
        {
          id: '103',
          cells: { client: 'Llibreria Ona', due: '28 December', total: '€380' },
          sortValues: { due: '2026-12-28', total: 380 },
        },
        {
          id: '102',
          cells: { client: 'Cinema Truffaut', due: '3 February', total: '€2,900' },
          sortValues: { due: '2027-02-03', total: 2900 },
        },
      ]}
      selectable
    />
  )
}
