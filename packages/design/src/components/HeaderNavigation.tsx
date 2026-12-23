'use client'

import { useId, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Highlight } from 'design:components/Highlight'
import { NavigationMarkContext } from 'design:components/NavigationMark'
import styles from './Header.module.css'

/**
 * Props for the HeaderNavigation component.
 */
export interface HeaderNavigationProps {
  /**
   * Name of the navigation for screen readers.
   */
  readonly label: string

  /**
   * The links, as items of a list.
   */
  readonly children: ReactNode
}

/**
 * Renders the links of a Header, with one highlight that slides to the
 * link of the current page. It is internal, and apart from Header so that
 * the links themselves can still come from the server.
 */
export function HeaderNavigation({ label, children }: HeaderNavigationProps) {
  const id = useId()

  return (
    // The bar stays on screen and its links scroll sideways. Without these two, a change of page
    // that also scrolls would send the highlight across the screen.
    <motion.nav layoutRoot layoutScroll className={styles.navigation} aria-label={label}>
      <ul className={styles.list}>
        <NavigationMarkContext value={<Highlight layoutId={id} radius={12} />}>
          {children}
        </NavigationMarkContext>
      </ul>
    </motion.nav>
  )
}
