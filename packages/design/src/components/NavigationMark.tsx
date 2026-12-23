'use client'

import { createContext, use, type ReactNode } from 'react'

/**
 * Holds what marks the current page in the navigation around a
 * NavigationLink. Header gives its sliding highlight, and Sidebar gives
 * none, so a page without a Header never loads the script of one.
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
