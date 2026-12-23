import { type ComponentType } from 'react'
import { catalogue, type Entry } from 'docs:catalogue'
import { FoundationPage } from 'docs:pages/FoundationPage'
import { OverviewPage } from 'docs:pages/OverviewPage'

/**
 * A page of the site.
 */
export interface Page {
  /**
   * Where the page lives. Starts and ends with a slash.
   */
  readonly path: string

  /**
   * Name shown in the dock and in the browser tab.
   */
  readonly title: string

  /**
   * Server component that renders the content of the page.
   */
  readonly Content: ComponentType

  /**
   * The component that the page is about, if it is about one.
   */
  readonly entry?: Entry
}

/**
 * Every page. The ones about components come from the catalogue.
 */
export const pages: readonly Page[] = [
  { path: '/', title: 'Overview', Content: OverviewPage },
  { path: '/foundation/', title: 'Foundation', Content: FoundationPage },
  ...catalogue
    .flatMap((group) => group.entries)
    .map((entry) => ({ path: entry.path, title: entry.title, Content: entry.Content, entry })),
]
