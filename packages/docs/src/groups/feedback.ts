import { AlertPage } from 'docs:pages/AlertPage'
import { ErrorBoundaryPage } from 'docs:pages/ErrorBoundaryPage'
import { IndicatorPage } from 'docs:pages/IndicatorPage'
import { ProgressPage } from 'docs:pages/ProgressPage'
import { RevealPage } from 'docs:pages/RevealPage'
import { SkeletonPage } from 'docs:pages/SkeletonPage'
import { SpinnerPage } from 'docs:pages/SpinnerPage'
import { ToasterPage } from 'docs:pages/ToasterPage'
import { type Group } from 'docs:catalogue'

export const feedback: Group = {
  title: 'Feedback',
  summary: 'What is loading, what is done and what went wrong.',
  entries: [
    {
      title: 'Alert',
      path: '/components/alert/',
      summary: 'Says something that matters, and stays on the page.',
      environment: 'server',
      preview: 'AlertPreview',
      span: 4,
      Content: AlertPage,
    },
    {
      title: 'Progress',
      path: '/components/progress/',
      summary: 'Shows how far something is.',
      environment: 'server',
      preview: 'ProgressPreview',
      span: 2,
      Content: ProgressPage,
    },
    {
      title: 'Spinner',
      path: '/components/spinner/',
      summary: 'Shows that work is under way.',
      environment: 'server',
      preview: 'SpinnerPreview',
      span: 2,
      Content: SpinnerPage,
    },
    {
      title: 'Skeleton',
      path: '/components/skeleton/',
      summary: 'Holds the place of what is loading.',
      environment: 'server',
      preview: 'SkeletonPreview',
      span: 2,
      height: 240,
      Content: SkeletonPage,
    },
    {
      title: 'Reveal',
      path: '/components/reveal/',
      summary: 'Brings content in when it is ready.',
      environment: 'server',
      preview: 'RevealPreview',
      span: 2,
      Content: RevealPage,
    },
    {
      title: 'ErrorBoundary',
      path: '/components/error-boundary/',
      summary: 'Contains a failure, and offers another try.',
      environment: 'client',
      preview: 'ErrorBoundaryPreview',
      span: 2,
      Content: ErrorBoundaryPage,
    },
    {
      title: 'Toaster',
      path: '/components/toaster/',
      summary: 'Says what just happened, without interrupting.',
      environment: 'client',
      preview: 'ToasterPreview',
      span: 4,
      Content: ToasterPage,
    },
    {
      title: 'Indicator',
      path: '/components/indicator/',
      summary: 'Marks a corner of an element, to say that something is there.',
      environment: 'client',
      preview: 'IndicatorPreview',
      span: 6,
      Content: IndicatorPage,
    },
  ],
}
