'use client'

import { use, type ReactNode } from 'react'
import { toPayloadPath, toPreviewPath } from 'docs:payload'

/**
 * The previews that were asked for, so that each one loads once.
 */
const previews = new Map<string, Promise<ReactNode>>()

/**
 * Loads the payload of a preview. The import waits for the browser,
 * because the server has no use for that module.
 */
async function loadPreview(name: string) {
  const { createFromFetch } = await import('@vitejs/plugin-rsc/browser')

  return createFromFetch<ReactNode>(fetch(toPayloadPath(toPreviewPath(name))))
}

/**
 * Props for the LazyPreview component.
 */
export interface LazyPreviewProps {
  /**
   * Name of the example, as in `examples/`.
   */
  readonly name: string
}

/**
 * Renders an example that loads when it first renders, and suspends until
 * then. Put it in a lazy Reveal, so that it loads on scroll.
 *
 * @param props - The name of the example.
 */
export function LazyPreview({ name }: LazyPreviewProps) {
  const preview = previews.get(name) ?? loadPreview(name)

  previews.set(name, preview)

  return use(preview)
}
