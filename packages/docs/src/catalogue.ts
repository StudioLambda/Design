import { type ComponentType } from 'react'
import { actions } from 'docs:groups/actions'
import { choices } from 'docs:groups/choices'
import { content } from 'docs:groups/content'
import { data } from 'docs:groups/data'
import { feedback } from 'docs:groups/feedback'
import { forms } from 'docs:groups/forms'
import { layout } from 'docs:groups/layout'
import { navigation } from 'docs:groups/navigation'
import { overlays } from 'docs:groups/overlays'
import { people } from 'docs:groups/people'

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
  readonly span: 2 | 4 | 6

  /**
   * How tall its example is in the gallery, in pixels, so that nothing
   * moves when it loads. Defaults to 160, which is right for any smaller
   * one, because a tile is at least that tall.
   */
  readonly height?: number

  /**
   * Server component with the examples and the props.
   */
  readonly Content: ComponentType
}

/**
 * Components with the same purpose.
 */
export interface Group {
  /**
   * Name of the family.
   */
  readonly title: string

  /**
   * What its components are for, in one sentence.
   */
  readonly summary: string

  /**
   * Its components, in display order.
   */
  readonly entries: readonly Entry[]
}

/**
 * Every component on display, by purpose. The entries are in `groups/`. One
 * that is not listed there has no page.
 */
export const catalogue: readonly Group[] = [
  content,
  layout,
  data,
  people,
  actions,
  forms,
  choices,
  navigation,
  overlays,
  feedback,
]
