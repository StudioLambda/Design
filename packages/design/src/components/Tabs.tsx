'use client'

import { useDeferredValue, useId, type ComponentProps } from 'react'
import { TabsContext } from 'design:components/useTabs'
import { usePanelMotion } from 'design:components/usePanelMotion'
import { useControlled } from 'design:hooks/useControlled'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Tabs.module.css'

/**
 * Props for the Tabs component, extending the native div attributes,
 * including `ref`. It needs either `defaultValue` or `value`, because
 * the server has to know which panel to send.
 *
 * @example
 * const props: TabsProps = { defaultValue: 'usage' }
 * const view = (
 *   <Tabs {...props}>
 *     <TabsList aria-label="Project">
 *       <Tab value="usage">Usage</Tab>
 *     </TabsList>
 *     <TabsPanel value="usage">Nothing used yet.</TabsPanel>
 *   </Tabs>
 * )
 */
export interface TabsProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /**
   * Value of the selected tab, when the caller keeps it. Change it in
   * `onChange`.
   *
   * @example
   * const view = <Tabs value={tab} onChange={setTab}>{parts}</Tabs>
   */
  readonly value?: string

  /**
   * Value of the tab selected at first, when the component keeps its
   * own.
   *
   * @example
   * const view = <Tabs defaultValue="usage">{parts}</Tabs>
   */
  readonly defaultValue?: string

  /**
   * Called with the value of each tab that gets selected.
   *
   * @example
   * const view = <Tabs value={tab} onChange={setTab}>{parts}</Tabs>
   */
  readonly onChange?: (value: string) => void
}

/**
 * Shows one of several panels at a time. Put a TabsList with a Tab for
 * each panel inside it, and then the TabsPanel components.
 *
 * A tab shows as selected at once. Its panel follows in the background,
 * so one that is slow or suspends does not hold up the tabs: the panel
 * before it stays, dimmed, until the next one is ready. The two then
 * move in the direction of the change, one out and the other in.
 *
 * @param props - Native div attributes and the selected value.
 * @throws When it gets neither `defaultValue` nor `value`.
 *
 * @example
 * const view = (
 *   <Tabs defaultValue="usage">
 *     <TabsList aria-label="Project">
 *       <Tab value="usage">Usage</Tab>
 *       <Tab value="members">Members</Tab>
 *     </TabsList>
 *     <TabsPanel value="usage">Nothing used yet.</TabsPanel>
 *     <TabsPanel value="members">Only you.</TabsPanel>
 *   </Tabs>
 * )
 */
export function Tabs({ value, defaultValue, onChange, className, ...props }: TabsProps) {
  const initialValue = value ?? defaultValue

  if (initialValue === undefined) {
    throw new Error('Tabs requires a defaultValue or a value')
  }

  const id = useId()
  const [selectedValue, setSelectedValue] = useControlled({
    value,
    defaultValue: initialValue,
    onChange,
  })
  const shownValue = useDeferredValue(selectedValue)

  const leavingValue = usePanelMotion(id, shownValue)

  function select(next: string) {
    if (next !== selectedValue) {
      setSelectedValue(next)
    }
  }

  return (
    <TabsContext value={{ id, selectedValue, shownValue, leavingValue, select }}>
      <div className={joinClassNames(styles.root, className)} {...props} />
    </TabsContext>
  )
}
