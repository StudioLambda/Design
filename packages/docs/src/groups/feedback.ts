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
      keywords: 'banner callout notice',
      environment: 'server',
      preview: 'AlertPreview',
      height: 71,
      Content: AlertPage,
    },
    {
      title: 'Progress',
      path: '/components/progress/',
      summary: 'Shows how far something is.',
      keywords: 'bar loading',
      environment: 'server',
      preview: 'ProgressPreview',
      height: 6,
      Content: ProgressPage,
    },
    {
      title: 'Spinner',
      path: '/components/spinner/',
      summary: 'Shows that work is under way.',
      keywords: 'loader loading',
      environment: 'server',
      preview: 'SpinnerPreview',
      height: 26,
      Content: SpinnerPage,
    },
    {
      title: 'Skeleton',
      path: '/components/skeleton/',
      summary: 'Holds the place of what is loading.',
      keywords: 'placeholder loading',
      environment: 'server',
      preview: 'SkeletonPreview',
      height: 262,
      Content: SkeletonPage,
    },
    {
      title: 'Reveal',
      path: '/components/reveal/',
      summary: 'Brings content in when it is ready.',
      keywords: 'suspense lazy',
      environment: 'server',
      preview: 'RevealPreview',
      height: 86,
      Content: RevealPage,
    },
    {
      title: 'ErrorBoundary',
      path: '/components/error-boundary/',
      summary: 'Contains a failure, and offers another try.',
      keywords: 'crash failure',
      environment: 'client',
      preview: 'ErrorBoundaryPreview',
      height: 86,
      Content: ErrorBoundaryPage,
    },
    {
      title: 'Toaster',
      path: '/components/toaster/',
      summary: 'Says what just happened, without interrupting.',
      keywords: 'toast notification snackbar',
      environment: 'client',
      preview: 'ToasterPreview',
      height: 80,
      Content: ToasterPage,
    },
    {
      title: 'Indicator',
      path: '/components/indicator/',
      summary: 'Marks a corner of an element, to say that something is there.',
      keywords: 'dot count badge',
      environment: 'client',
      preview: 'IndicatorPreview',
      Content: IndicatorPage,
    },
  ],
}
