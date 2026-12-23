'use client'

import { Activity, type ComponentProps } from 'react'
import { toTabsId, useTabs } from 'design:components/useTabs'
import { joinClassNames } from 'design:joinClassNames'
import styles from './TabsPanel.module.css'

/**
 * Props for the TabsPanel component, extending the native div
 * attributes, including `ref`. The `id` is not accepted, because it ties
 * the panel to its tab.
 *
 * @example
 * const props: TabsPanelProps = { value: 'usage', children: 'Nothing used yet.' }
 * const view = <TabsPanel {...props} />
 */
export interface TabsPanelProps extends Omit<ComponentProps<'div'>, 'id'> {
  /**
   * Says which tab opens it: the Tab with the same value.
   *
   * @example
   * const view = <TabsPanel value="usage">Nothing used yet.</TabsPanel>
   */
  readonly value: string
}

/**
 * Renders the content of one tab. It comes as children, so a server
 * component can render it.
 *
 * A hidden panel keeps its state and what was typed into it, but its
 * effects are cleaned up until it shows again. The server HTML holds the
 * content of the selected panel only. React renders the others in the
 * browser when it is idle.
 *
 * @param props - Native div attributes and the value.
 * @throws When there is no Tabs around it.
 *
 * @example
 * const view = <TabsPanel value="usage">Nothing used yet.</TabsPanel>
 */
export function TabsPanel({ value, className, children, ...props }: TabsPanelProps) {
  const { id, selectedValue, shownValue, leavingValue } = useTabs('TabsPanel')
  const isShown = value === shownValue
  const isLeaving = !isShown && value === leavingValue
  const isVisible = isShown || isLeaving

  return (
    <div
      role="tabpanel"
      id={toTabsId(id, 'panel', value)}
      className={joinClassNames(styles.root, className)}
      aria-labelledby={toTabsId(id, 'tab', value)}
      aria-busy={isShown && selectedValue !== shownValue}
      tabIndex={0}
      {...props}
      inert={isLeaving}
      hidden={!isVisible}>
      <Activity mode={isVisible ? 'visible' : 'hidden'}>{children}</Activity>
    </div>
  )
}
