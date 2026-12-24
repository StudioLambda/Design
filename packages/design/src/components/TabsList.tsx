'use client'

import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from 'react'
import { HoverFill } from 'design:components/HoverFill'
import { toTabsId, useTabs } from 'design:components/useTabs'
import { joinClassNames } from 'design:joinClassNames'
import { moveFocus } from 'design:moveFocus'
import styles from './TabsList.module.css'

/**
 * Width of a faded side, in pixels. The same as `--_fade` in the
 * stylesheet.
 */
const fade = 48

/**
 * Props for the TabsList component, extending the native div
 * attributes, including `ref`. Name it with `aria-label` or
 * `aria-labelledby`, so that a screen reader says what the tabs are for.
 *
 * @example
 * const props: TabsListProps = { 'aria-label': 'Project' }
 * const view = <TabsList {...props}>{tabs}</TabsList>
 */
export interface TabsListProps extends ComponentProps<'div'> {
  /**
   * How large its tabs are: 32px high for `small`, such as inside a card, 44px
   * for `medium` and 52px for `large`. On a touch screen a small one stays at
   * 44px. Defaults to `medium`.
   *
   * @example
   * const view = <TabsList size="small" aria-label="Project">{tabs}</TabsList>
   */
  readonly size?: 'small' | 'medium' | 'large'
}

/**
 * Renders the bar that holds the Tab components. Tab goes to the
 * selected one, and from there the arrow keys, Home and End go to the
 * others and select them. Disabled tabs are skipped.
 *
 * A bar wider than its space scrolls sideways, and keeps the selected
 * tab in view without moving the page.
 *
 * One faint fill follows the pointer from tab to tab, and fades out over
 * the selected one, which has its highlight.
 *
 * When there are more tabs than fit, the bar scrolls. It fades on each side
 * that has more, with an arrow that goes there. `className` and `style` go
 * to the bar, and the rest to the `tablist` inside it.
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
export function TabsList({
  size = 'medium',
  ref,
  className,
  style,
  onKeyDown,
  ...props
}: TabsListProps) {
  const { id, selectedValue } = useTabs('TabsList')
  const scroller = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [hasMore, setHasMore] = useState({ left: false, right: false })

  useImperativeHandle(ref, () => list.current as HTMLDivElement)

  function measure() {
    if (scroller.current === null || list.current === null) {
      return
    }

    // Where they are on screen, so it holds from right to left. A pixel of room for rounding.
    const bar = scroller.current.getBoundingClientRect()
    const content = list.current.getBoundingClientRect()
    const left = content.left < bar.left - 1
    const right = content.right > bar.right + 1

    setHasMore((current) =>
      current.left === left && current.right === right ? current : { left, right }
    )
  }

  const onResize = useEffectEvent(function () {
    measure()

    // A tab that grows for its spinner stays whole.
    const busyTab = list.current?.querySelector('[aria-busy="true"]')

    if (scroller.current !== null && busyTab) {
      reveal(scroller.current, busyTab, 'instant')
    }
  })

  useEffect(function () {
    const observer = new ResizeObserver(() => onResize())

    for (const element of [scroller.current, list.current]) {
      if (element !== null) {
        observer.observe(element)
      }
    }

    return () => observer.disconnect()
  }, [])

  useEffect(
    function () {
      const tab = document.getElementById(toTabsId(id, 'tab', selectedValue))

      if (scroller.current !== null && tab !== null) {
        reveal(scroller.current, tab)
      }
    },
    [id, selectedValue]
  )

  function onListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)

    // The press selects the tab that took focus.
    moveFocus(event, '[role="tab"]:not(:disabled)', 'horizontal')?.click()
  }

  function scroll(direction: 1 | -1) {
    const { current } = scroller

    current?.scrollBy({ left: direction * (current.clientWidth - 2 * fade) })
  }

  return (
    <div className={joinClassNames(styles.root, className)} style={style} data-size={size}>
      <div
        ref={scroller}
        className={styles.scroller}
        data-more-left={hasMore.left || undefined}
        data-more-right={hasMore.right || undefined}
        onScroll={measure}>
        <HoverFill />
        <div
          ref={list}
          role="tablist"
          className={styles.list}
          onKeyDown={onListKeyDown}
          {...props}
        />
      </div>
      <Arrow side="left" isShown={hasMore.left} onClick={() => scroll(-1)} />
      <Arrow side="right" isShown={hasMore.right} onClick={() => scroll(1)} />
    </div>
  )
}

/**
 * Props for the Arrow component.
 */
interface ArrowProps {
  /**
   * The side of the bar it is on, and points to.
   */
  readonly side: 'left' | 'right'

  /**
   * Whether there is more on that side.
   */
  readonly isShown: boolean

  /**
   * Runs when it is pressed.
   */
  readonly onClick: () => void
}

/**
 * Renders the arrow on one side of the bar. It is for a pointer only,
 * because the arrow keys already go through every tab.
 */
function Arrow({ side, isShown, onClick }: ArrowProps) {
  return (
    <button
      type="button"
      className={styles.arrow}
      data-side={side}
      data-shown={isShown || undefined}
      tabIndex={-1}
      aria-hidden="true"
      onClick={onClick}>
      <svg
        width="14"
        height="14"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d={side === 'left' ? 'M11 4 6 9l5 5' : 'm7 4 5 5-5 5'} />
      </svg>
    </button>
  )
}

/**
 * Scrolls the bar until a tab is clear of its faded sides. Not
 * `scrollIntoView`, which would scroll the page as well.
 */
function reveal(scroller: HTMLElement, tab: Element, behavior?: ScrollBehavior) {
  const bar = scroller.getBoundingClientRect()
  const { left, right } = tab.getBoundingClientRect()
  const hiddenLeft = Math.min(0, left - bar.left - fade)
  const hiddenRight = Math.max(0, right - bar.right + fade)

  scroller.scrollBy({ left: hiddenLeft || hiddenRight, behavior })
}
