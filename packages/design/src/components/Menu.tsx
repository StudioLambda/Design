'use client'

import {
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ToggleEvent,
} from 'react'
import { Popover, type PopoverProps } from 'design:components/Popover'
import { joinClassNames } from 'design:joinClassNames'
import { moveFocus } from 'design:moveFocus'
import styles from './Menu.module.css'

/**
 * The items that can take focus. Unavailable ones are skipped.
 */
const itemSelector = '[role="menuitem"]:not([aria-disabled="true"])'

/**
 * How long a pause between two letters starts a new search, in
 * milliseconds.
 */
const typingPause = 500

/**
 * Props for the Menu component, extending those of Popover, including
 * `ref`. The menu handles its own keys, focus and closing, so it does
 * not accept the handlers it needs for them.
 *
 * @example
 * const props: MenuProps = { id: 'project-menu', label: 'Project' }
 * const view = <Menu {...props} />
 */
export interface MenuProps extends Omit<
  PopoverProps,
  'aria-label' | 'onToggle' | 'onKeyDown' | 'onPointerOver' | 'onClickCapture'
> {
  /**
   * Accessible name of the menu, which is not shown. Use the name of
   * the button that opens it.
   *
   * @example
   * const view = <Menu id="project-menu" label="Project" />
   */
  readonly label: string
}

/**
 * Renders a list of actions beside the button that opens it, on top of
 * Popover. Its children are MenuItem, with a Separator between groups.
 *
 * Open it with a button that has a `popoverTarget`, and give that button
 * `aria-haspopup="menu"`. The first item takes the focus. The arrows,
 * Home and End move it, letters find an item by its text, and Escape or
 * Tab closes the menu. The focus then returns to the button.
 *
 * @param props - Popover props and the name of the menu.
 *
 * @example
 * const view = (
 *   <>
 *     <Button popoverTarget="project-menu" aria-haspopup="menu">Project</Button>
 *     <Menu id="project-menu" label="Project">
 *       <MenuItem href="/settings/">Settings</MenuItem>
 *       <MenuItem action={archive}>Archive</MenuItem>
 *     </Menu>
 *   </>
 * )
 */
export function Menu({ label, className, ...props }: MenuProps) {
  const typed = useRef({ text: '', time: 0 })

  function onToggle(event: ToggleEvent<HTMLDivElement>) {
    if (event.newState === 'open') {
      typed.current = { text: '', time: 0 }
      const menu = event.currentTarget
      // In a menu of pages it starts where the visitor is.
      const item =
        menu.querySelector<HTMLElement>(`${itemSelector}[aria-current]`) ??
        menu.querySelector<HTMLElement>(itemSelector)

      item?.focus()
    }
  }

  /**
   * Focuses the next item that starts with what was typed. The same
   * letter again goes to the next item with that letter.
   */
  function find(event: KeyboardEvent<HTMLDivElement>, text: string) {
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>(itemSelector)]
    const isRepeated = [...text].every((letter) => letter === text[0])
    const query = isRepeated ? text.slice(0, 1) : text
    const current = items.findIndex((item) => item === document.activeElement)
    const start = isRepeated ? current + 1 : Math.max(current, 0)

    const match = [...items.slice(start), ...items.slice(0, start)].find((item) =>
      item.textContent.trim().toLocaleLowerCase().startsWith(query)
    )

    match?.focus()
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (moveFocus(event, itemSelector, 'vertical') !== undefined) {
      return
    }

    if (event.key === 'Tab') {
      // The focus goes back to the button first, so Tab moves on from there.
      event.currentTarget.hidePopover()

      return
    }

    const { text, time } = typed.current
    const previous = event.timeStamp - time < typingPause ? text : ''
    const isLetter = event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey

    // A space is part of a name only after its first letter. It presses otherwise.
    if (isLetter && (event.key !== ' ' || previous !== '')) {
      const next = previous + event.key.toLocaleLowerCase()

      event.preventDefault()
      typed.current = { text: next, time: event.timeStamp }
      find(event, next)

      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      const item = document.activeElement

      // The browser presses a link on Enter alone, and an item without one never.
      if (event.key === 'Enter' && item?.hasAttribute('href')) {
        return
      }

      event.preventDefault()

      // Holding the key that opened the menu must not choose the first item.
      if (!event.repeat && item instanceof HTMLElement && item.matches(itemSelector)) {
        item.click()
      }
    }
  }

  function onPointerOver(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'touch' && event.target instanceof Element) {
      event.target.closest<HTMLElement>(itemSelector)?.focus({ preventScroll: true })
    }
  }

  /**
   * Closes on choice. It runs before the item does, so the focus is back
   * on the button when an action opens a dialog.
   */
  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    const item = event.target instanceof Element ? event.target.closest(itemSelector) : null

    // An item with an action closes the menu itself, once it is done.
    if (item !== null && !item.hasAttribute('data-action')) {
      event.currentTarget.hidePopover()
    }
  }

  return (
    <Popover
      role="menu"
      {...props}
      className={joinClassNames(styles.root, className)}
      aria-label={label}
      onToggle={onToggle}
      onKeyDown={onKeyDown}
      onPointerOver={onPointerOver}
      onClickCapture={onClickCapture}
    />
  )
}
