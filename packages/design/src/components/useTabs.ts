'use client'

import { createContext, use } from 'react'

/**
 * What Tabs shares with its parts.
 */
export interface TabsContextValue {
  /**
   * Identifies this set of tabs on the page.
   */
  readonly id: string

  /**
   * Value of the selected tab.
   */
  readonly selectedValue: string

  /**
   * Value of the panel on screen. It stays behind `selectedValue` until
   * the next panel is ready.
   */
  readonly shownValue: string

  /**
   * Value of the panel that is on its way out, if any.
   */
  readonly leavingValue: string | undefined

  /**
   * Selects a tab. Does nothing when it is selected already.
   */
  readonly select: (value: string) => void
}

/**
 * Holds the state of the nearest Tabs, or `undefined` outside of one.
 */
export const TabsContext = createContext<TabsContextValue | undefined>(undefined)

/**
 * Reads the state of the nearest Tabs.
 *
 * @param caller - Name of the component that reads it, for the error.
 * @returns The state, which Tabs owns.
 * @throws When there is no Tabs around the caller.
 *
 * @example
 * const { selectedValue } = useTabs('Tab')
 */
export function useTabs(caller: string) {
  const context = use(TabsContext)

  if (context === undefined) {
    throw new Error(`${caller} requires a <Tabs> parent`)
  }

  return context
}

/**
 * Builds the `id` that ties a tab to its panel. Values are encoded,
 * since an `id` with a space cannot be referenced by `aria-controls`.
 *
 * @param id - Identifies the set of tabs.
 * @param part - Which of the two elements it is for.
 * @param value - Value of the tab.
 * @returns An `id` that is unique on the page.
 *
 * @example
 * const panelId = toTabsId(id, 'panel', 'usage')
 */
export function toTabsId(id: string, part: 'tab' | 'panel', value: string) {
  return `${id}-${part}-${encodeURIComponent(value)}`
}
