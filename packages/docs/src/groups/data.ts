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
      keywords: 'graph plot',
      environment: 'server',
      preview: 'ChartPreview',
      height: 259,
      Content: ChartPage,
    },
    {
      title: 'Table',
      path: '/components/table/',
      summary: 'Rows to compare, sort, select and act on.',
      keywords: 'data grid',
      environment: 'server',
      preview: 'TablePreview',
      height: 274,
      Content: TablePage,
    },
    {
      title: 'Badge',
      path: '/components/badge/',
      summary: 'A short label for a status or a category.',
      keywords: 'tag pill label',
      environment: 'server',
      preview: 'BadgePreview',
      height: 68,
      Content: BadgePage,
    },
    {
      title: 'LocalTime',
      path: '/components/local-time/',
      summary: 'A date in the time zone of the visitor.',
      keywords: 'date timezone',
      environment: 'client',
      preview: 'LocalTimePreview',
      height: 26,
      Content: LocalTimePage,
    },
    {
      title: 'DescriptionList',
      path: '/components/description-list/',
      summary: 'Terms and values, or a few large numbers.',
      keywords: 'stats metrics key value',
      environment: 'server',
      preview: 'DescriptionListPreview',
      height: 93,
      Content: DescriptionListPage,
    },
    {
      title: 'Trend',
      path: '/components/trend/',
      summary: 'How a number changed.',
      keywords: 'delta change',
      environment: 'server',
      preview: 'TrendPreview',
      height: 57,
      Content: TrendPage,
    },
    {
      title: 'Timeline',
      path: '/components/timeline/',
      summary: 'Events in order, down or across.',
      environment: 'server',
      preview: 'TimelinePreview',
      height: 168,
      Content: TimelinePage,
    },
  ],
}
