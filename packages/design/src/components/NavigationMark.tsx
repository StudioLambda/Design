'use client'

import { createContext, use, type ReactNode } from 'react'

/**
 * Holds what marks the current page in the navigation around a
 * NavigationLink. Header and Sidebar give a highlight that slides, and a
 * SidebarGroup on its own, as in a footer, has none.
 */
export const NavigationMarkContext = createContext<ReactNode>(null)

/**
 * Renders the mark of the navigation around it, if there is one. It is
 * internal, and apart from NavigationLink so that NavigationLink itself
 * renders on the server.
 */
export function NavigationMark() {
  return use(NavigationMarkContext)
}
