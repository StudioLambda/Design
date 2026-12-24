import { BadgePage } from 'docs:pages/BadgePage'
import { ChartPage } from 'docs:pages/ChartPage'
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
      title: 'Chart',
      path: '/components/chart/',
      summary: 'Numbers as a line or as bars, with others to compare.',
      environment: 'server',
      preview: 'ChartPreview',
      span: 6,
      height: 262,
      Content: ChartPage,
    },
    {
      title: 'Table',
      path: '/components/table/',
      summary: 'Rows to compare, sort, select and act on.',
      environment: 'server',
      preview: 'TablePreview',
      span: 2,
      height: 246,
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
      title: 'DescriptionList',
      path: '/components/description-list/',
      summary: 'Terms and values, or a few large numbers.',
      environment: 'server',
      preview: 'DescriptionListPreview',
      span: 2,
      height: 172,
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
