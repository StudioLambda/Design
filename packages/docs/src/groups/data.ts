import { BadgePage } from 'docs:pages/BadgePage'
import { DataTablePage } from 'docs:pages/DataTablePage'
import { DescriptionListPage } from 'docs:pages/DescriptionListPage'
import { LocalTimePage } from 'docs:pages/LocalTimePage'
import { TablePage } from 'docs:pages/TablePage'
import { TimelinePage } from 'docs:pages/TimelinePage'
import { TrendPage } from 'docs:pages/TrendPage'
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
    {
      title: 'DescriptionList',
      path: '/components/description-list/',
      summary: 'Terms and values, or a few large numbers.',
      environment: 'server',
      preview: 'DescriptionListPreview',
      span: 2,
      Content: DescriptionListPage,
    },
    {
      title: 'Trend',
      path: '/components/trend/',
      summary: 'How a number changed.',
      environment: 'server',
      preview: 'TrendPreview',
      span: 2,
      Content: TrendPage,
    },
    {
      title: 'Timeline',
      path: '/components/timeline/',
      summary: 'Events in order, down or across.',
      environment: 'server',
      preview: 'TimelinePreview',
      span: 2,
      Content: TimelinePage,
    },
  ],
}
