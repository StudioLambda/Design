import { type ComponentType } from 'react'
import { actions } from 'docs:groups/actions'
import { waiting } from 'docs:groups/waiting'
import { content } from 'docs:groups/content'
import { disclosure } from 'docs:groups/disclosure'
import { forms } from 'docs:groups/forms'
import { layout } from 'docs:groups/layout'
import { navigation } from 'docs:groups/navigation'
import { overlays } from 'docs:groups/overlays'
import { pickers } from 'docs:groups/pickers'

/**
 * A component on display.
 */
export interface Entry {
  /**
   * Name of the component, as it is exported.
   */
  readonly title: string

  /**
   * Where its page lives. Starts and ends with a slash.
   */
  readonly path: string

  /**
   * What the component is for, in one sentence.
   */
  readonly summary: string

  /**
   * Where the component runs. A `client` one sends JavaScript, and a
   * `fallback` one only a small script for older browsers.
   */
  readonly environment: 'server' | 'fallback' | 'client'

  /**
   * Name of the example that represents it.
   */
  readonly preview: string

  /**
   * How much of a row it takes in the gallery. Each row adds up to six.
   */
  readonly span: 2 | 4

  /**
   * Server component with the examples and the props.
   */
  readonly Content: ComponentType
}

/**
 * A family of components.
 */
export interface Group {
  /**
   * Name of the family.
   */
  readonly title: string

  /**
   * Its components, in display order.
   */
  readonly entries: readonly Entry[]
}

/**
 * Every component on display, by family. The entries are in `groups/`. One
 * that is not listed there has no page.
 */
export const catalogue: readonly Group[] = [
  content,
  layout,
  actions,
  waiting,
  forms,
  disclosure,
  overlays,
  navigation,
  pickers,
]
