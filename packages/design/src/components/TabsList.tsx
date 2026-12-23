'use client'

import {
  useEffect,
  useImperativeHandle,
  useRef,
  type ComponentProps,
  type KeyboardEvent,
} from 'react'
import { toTabsId, useTabs } from 'design:components/useTabs'
import { joinClassNames } from 'design:joinClassNames'
import { moveFocus } from 'design:moveFocus'
import styles from './TabsList.module.css'

/**
 * Props for the TabsList component, extending the native div
 * attributes, including `ref`. Name it with `aria-label` or
 * `aria-labelledby`, so that a screen reader says what the tabs are for.
 *
 * @example
 * const props: TabsListProps = { 'aria-label': 'Project' }
 * const view = <TabsList {...props}>{tabs}</TabsList>
 */
export interface TabsListProps extends ComponentProps<'div'> {}

/**
 * Renders the bar that holds the Tab components. Tab goes to the
 * selected one, and from there the arrow keys, Home and End go to the
 * others and select them. Disabled tabs are skipped.
 *
 * A bar wider than its space scrolls sideways, and keeps the selected
 * tab in view without moving the page.
 *
 * @param props - Native div attributes, with the tabs as children.
 * @throws When there is no Tabs around it.
 *
 * @example
 * const view = (
 *   <TabsList aria-label="Project">
 *     <Tab value="usage">Usage</Tab>
 *     <Tab value="members">Members</Tab>
 *   </TabsList>
 * )
 */
export function TabsList({ ref, className, onKeyDown, ...props }: TabsListProps) {
  const { id, selectedValue } = useTabs('TabsList')
  const list = useRef<HTMLDivElement>(null)

  useImperativeHandle(ref, () => list.current as HTMLDivElement)

  useEffect(
    function () {
      const tab = document.getElementById(toTabsId(id, 'tab', selectedValue))

      if (list.current === null || tab === null) {
        return
      }

      // Not `scrollIntoView`, which would scroll the page as well.
      const bar = list.current.getBoundingClientRect()
      const { left, right } = tab.getBoundingClientRect()
      const hiddenBefore = Math.min(0, left - bar.left)
      const hiddenAfter = Math.max(0, right - bar.right)

      list.current.scrollBy({ left: hiddenBefore + hiddenAfter })
    },
    [id, selectedValue]
  )

  function onListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)

    // The press selects the tab that took focus.
    moveFocus(event, '[role="tab"]:not(:disabled)', 'horizontal')?.click()
  }

  return (
    <div
      ref={list}
      role="tablist"
      className={joinClassNames(styles.root, className)}
      onKeyDown={onListKeyDown}
      {...props}
    />
  )
}
