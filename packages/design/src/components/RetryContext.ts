'use client'

import { createContext } from 'react'

/**
 * Clears the failure of the nearest ErrorBoundary. It is `null` outside
 * a fallback. Internal: a Button with the `--retry` command reads it.
 */
export const RetryContext = createContext<(() => void) | null>(null)
