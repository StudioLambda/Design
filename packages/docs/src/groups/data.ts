import { BadgePage } from 'docs:pages/BadgePage'
import { DataTablePage } from 'docs:pages/DataTablePage'
import { LocalTimePage } from 'docs:pages/LocalTimePage'
import { TablePage } from 'docs:pages/TablePage'
import { type Group } from 'docs:catalogue'

export const data: Group = {
  title: 'Data',
  summary: 'Values to look up, compare and scan.',
  entries: [
    {
      title: 'Table',
      path: '/components/table/',
      summary: 'Rows to look up and compare.',
      environment: 'server',
      preview: 'TablePreview',
      span: 2,
      Content: TablePage,
    },
    {
      title: 'Badge',
      path: '/components/badge/',
      summary: 'A short label for a status or a category.',
      environment: 'server',
      preview: 'BadgePreview',
      span: 2,
      Content: BadgePage,
    },
    {
      title: 'LocalTime',
      path: '/components/local-time/',
      summary: 'A date in the time zone of the visitor.',
      environment: 'client',
      preview: 'LocalTimePreview',
      span: 2,
      Content: LocalTimePage,
    },
    {
      title: 'DataTable',
      path: '/components/data-table/',
      summary: 'Rows to sort, select and act on together.',
      environment: 'client',
      preview: 'DataTablePreview',
      span: 6,
      Content: DataTablePage,
    },
  ],
}
