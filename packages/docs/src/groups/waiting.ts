import { ErrorBoundaryPage } from 'docs:pages/ErrorBoundaryPage'
import { LocalTimePage } from 'docs:pages/LocalTimePage'
import { RevealPage } from 'docs:pages/RevealPage'
import { SkeletonPage } from 'docs:pages/SkeletonPage'
import { type Group } from 'docs:catalogue'

export const waiting: Group = {
  title: 'Waiting',
  entries: [
    {
      title: 'Skeleton',
      path: '/components/skeleton/',
      summary: 'Holds the place of what is loading.',
      environment: 'server',
      preview: 'SkeletonPreview',
      span: 2,
      Content: SkeletonPage,
    },
    {
      title: 'Reveal',
      path: '/components/reveal/',
      summary: 'Brings content in when it is ready.',
      environment: 'server',
      preview: 'RevealPreview',
      span: 4,
      Content: RevealPage,
    },
    {
      title: 'ErrorBoundary',
      path: '/components/error-boundary/',
      summary: 'Contains a failure, and offers another try.',
      environment: 'client',
      preview: 'ErrorBoundaryPreview',
      span: 4,
      Content: ErrorBoundaryPage,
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
  ],
}
