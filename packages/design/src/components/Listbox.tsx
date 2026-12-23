'use client'

import { type MouseEvent, type ReactNode } from 'react'
import { Spinner } from 'design:components/Spinner'
import { type useListbox } from 'design:hooks/useListbox'
import styles from './Listbox.module.css'

/**
 * An item of a Listbox.
 */
export interface ListboxItem {
  /**
   * Text of the item.
   */
  readonly label: string

  /**
   * Supporting text at the end, such as a shortcut.
   */
  readonly hint?: string

  /**
   * Where the item goes. With it the item is a real link.
   */
  readonly href?: string

  /**
   * Whether the item is the current value. Leave it out in a list that
   * keeps no value.
   */
  readonly isSelected?: boolean

  /**
   * Whether what the item started is still under way, so that it cannot
   * be chosen again.
   */
  readonly isRunning?: boolean

  /**
   * Called when the item is pressed, or chosen with Enter.
   */
  readonly onChoose: () => void
}

/**
 * Items that belong together.
 */
export interface ListboxGroup {
  /**
   * Name of the group. Without one the items stand on their own.
   */
  readonly title?: string

  /**
   * The items, in display order.
   */
  readonly items: readonly ListboxItem[]
}

/**
 * Props for the Listbox component.
 */
export interface ListboxProps {
  /**
   * What `useListbox` returned to the owner of the input.
   */
  readonly listbox: ReturnType<typeof useListbox>

  /**
   * Accessible name of the list.
   */
  readonly label: string

  /**
   * The items. Leave out groups with none.
   */
  readonly groups: readonly ListboxGroup[]

  /**
   * Whether these items are about to be replaced.
   */
  readonly isBusy: boolean

  /**
   * What to show when there are no items.
   */
  readonly emptyLabel: string
}

/**
 * Renders the list that Combobox and CommandPalette share. It is
 * internal. Focus stays in the input of the owner, so the items take
 * none, and pressing one does not move it.
 *
 * @param props - The items and the state from `useListbox`.
 */
export function Listbox({ listbox, label, groups, isBusy, emptyLabel }: ListboxProps) {
  const starts = groups.map((_, index) =>
    groups.slice(0, index).reduce((total, group) => total + group.items.length, 0)
  )

  // Focus would leave the input otherwise.
  function onMouseDown(event: MouseEvent) {
    event.preventDefault()
  }

  function renderItem(item: ListboxItem, index: number): ReactNode {
    const isActive = index === listbox.activeIndex
    const Element = item.href === undefined ? 'div' : 'a'

    // Moving, and not entering, because the list also scrolls under a pointer at rest.
    function onPointerMove() {
      listbox.setActiveIndex(index)
    }

    return (
      <Element
        key={index}
        id={listbox.getItemId(index)}
        className={styles.item}
        role="option"
        tabIndex={-1}
        href={item.href}
        aria-selected={item.isSelected ?? isActive}
        aria-disabled={item.isRunning || undefined}
        aria-busy={item.isRunning || undefined}
        data-active={isActive || undefined}
        onPointerMove={onPointerMove}
        onClick={item.onChoose}>
        <span className={styles.label}>{item.label}</span>
        {item.hint !== undefined && <span className={styles.hint}>{item.hint}</span>}
        {item.isRunning && <Spinner />}
        {item.isSelected && (
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="m4 9.5 3.5 3.5L14 5.5" />
          </svg>
        )}
      </Element>
    )
  }

  return (
    <>
      <div
        id={listbox.id}
        className={styles.root}
        role="listbox"
        aria-label={label}
        aria-busy={isBusy}
        onMouseDown={onMouseDown}>
        {groups.map(function (group, groupIndex) {
          const start = starts[groupIndex] ?? 0
          const children = group.items.map((item, index) => renderItem(item, start + index))

          if (group.title === undefined) {
            return children
          }

          return (
            <div key={group.title} className={styles.group} role="group" aria-label={group.title}>
              <div className={styles.title} aria-hidden="true">
                {group.title}
              </div>
              {children}
            </div>
          )
        })}
      </div>
      {listbox.activeIndex === -1 && (
        <div className={styles.empty}>{isBusy ? <Spinner /> : emptyLabel}</div>
      )}
    </>
  )
}
