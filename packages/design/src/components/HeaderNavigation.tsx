'use client'

import { use, useEffect, useId, useRef, type ReactNode } from 'react'
import { HeaderViewContext } from 'design:components/HeaderViewContext'
import { Highlight } from 'design:components/Highlight'
import { HoverFill } from 'design:components/HoverFill'
import { NavigationMarkContext } from 'design:components/NavigationMark'
import { followSections } from 'design:followSections'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Header.module.css'
import popoverStyles from './Popover.module.css'

/**
 * Props for the HeaderNavigation component.
 */
export interface HeaderNavigationProps {
  /**
   * Name of the navigation for screen readers.
   */
  readonly label: string

  /**
   * The `id` that a button opens it by, for links that go into a menu when
   * there is no room for them.
   */
  readonly menuId?: string | undefined

  /**
   * The links, as items of a list.
   */
  readonly children: ReactNode
}

/**
 * Renders the links of a Header, with one highlight that slides to the
 * link of the current page, and a fainter one that follows the scroll over
 * the links with a `section`. It is internal, and apart from Header so that
 * the links themselves can still come from the server.
 */
export function HeaderNavigation({ label, menuId, children }: HeaderNavigationProps) {
  const id = useId()
  const shared = use(HeaderViewContext)
  const navigation = useRef<HTMLElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const sections = useRef<ReturnType<typeof followSections>>(null)

  useEffect(function () {
    sections.current = followSections(navigation.current!, fill.current!)

    return () => sections.current?.stop()
  }, [])

  // After every render, since the links can be others.
  useEffect(function () {
    sections.current?.read()
  })

  return (
    <nav
      ref={navigation}
      id={menuId}
      popover={menuId === undefined ? undefined : 'auto'}
      className={joinClassNames(
        styles.navigation,
        menuId === undefined ? undefined : popoverStyles.root
      )}
      aria-label={label}>
      <HoverFill />
      <span ref={fill} className={styles.section} aria-hidden="true" />
      <ul className={styles.list}>
        <NavigationMarkContext
          value={shared === null ? null : <Highlight layoutId={shared ?? id} radius={12} />}>
          {children}
        </NavigationMarkContext>
      </ul>
    </nav>
  )
}
