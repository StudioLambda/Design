'use client'

import { createContext } from 'react'

/**
 * Tells the parts of a Header with a `view` which highlight they share, as
 * the `layoutId` of a Highlight. It is `null` in the view that leaves,
 * which has handed the highlight on, and `undefined` in a Header with no
 * `view`. It is internal.
 */
export const HeaderViewContext = createContext<string | null | undefined>(undefined)
