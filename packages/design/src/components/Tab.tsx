'use client'

import { type ComponentProps, type MouseEvent } from 'react'
import { Highlight } from 'design:components/Highlight'
import { Spinner } from 'design:components/Spinner'
import { toTabsId, useTabs } from 'design:components/useTabs'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Tab.module.css'

/**
 * Props for the Tab component, extending the native button attributes,
 * including `ref`. A `disabled` tab cannot be selected, and the arrow
 * keys skip it. The `id` is not accepted, because it ties the tab to
 * its panel.
 *
 * @example
 * const props: TabProps = { value: 'usage', children: 'Usage' }
 * const view = <Tab {...props} />
 */
export interface TabProps extends Omit<ComponentProps<'button'>, 'id' | 'value'> {
  /**
   * Says which panel it opens: the TabsPanel with the same value.
   *
   * @example
   * const view = <Tab value="usage">Usage</Tab>
   */
  readonly value: string
}

/**
 * Renders one tab. It is selected by a press, or by moving to it with
 * the keyboard. A caller's own `onClick` runs in both cases, before the
 * change.
 *
 * While its panel is late, the tab grows to make room for a spinner.
 *
 * @param props - Native button attributes and the value.
 * @throws When there is no Tabs around it.
 *
 * @example
 * const view = <Tab value="usage">Usage</Tab>
 */
export function Tab({ value, className, onClick, children, ...props }: TabProps) {
  const { id, selectedValue, shownValue, select } = useTabs('Tab')
  const isSelected = value === selectedValue

  function onTabClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event)
    select(value)
  }

  return (
    <button
      type="button"
      role="tab"
      id={toTabsId(id, 'tab', value)}
      className={joinClassNames(styles.root, className)}
      aria-selected={isSelected}
      aria-busy={isSelected && selectedValue !== shownValue}
      aria-controls={toTabsId(id, 'panel', value)}
      tabIndex={isSelected ? 0 : -1}
      onClick={onTabClick}
      {...props}>
      {isSelected && <Highlight layoutId={id} />}
      {/* Always there, so that it can also leave. It has no width until the tab is busy. */}
      <span className={styles.spinner}>
        <Spinner />
      </span>
      {children}
    </button>
  )
}
