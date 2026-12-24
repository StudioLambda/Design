'use client'

import { useId, type ReactNode } from 'react'
import { Highlight } from 'design:components/Highlight'
import { NavigationMarkContext } from 'design:components/NavigationMark'

/**
 * Props for the SidebarLinks component.
 */
export interface SidebarLinksProps {
  /**
   * The groups of links.
   */
  readonly children: ReactNode
}

/**
 * Gives the links of a Sidebar one highlight, which slides to the link of
 * the current page. It is internal, and apart from Sidebar so that the
 * links themselves can still come from the server.
 */
export function SidebarLinks({ children }: SidebarLinksProps) {
  const id = useId()

  return (
    <NavigationMarkContext value={<Highlight layoutId={id} radius={12} />}>
      {children}
    </NavigationMarkContext>
  )
}
