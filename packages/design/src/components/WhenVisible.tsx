'use client'

import { Fragment, useEffect, useRef, useState, type FragmentInstance, type ReactNode } from 'react'

/**
 * Props for the WhenVisible component.
 */
export interface WhenVisibleProps {
  /**
   * What to show until then. It needs an element with a size.
   */
  readonly fallback: ReactNode

  /**
   * What to render once the fallback is in view.
   */
  readonly children: ReactNode
}

/**
 * Renders its fallback until that is scrolled into view, and its children
 * from then on. It is internal, and apart from Reveal so that only a
 * `lazy` one sends JavaScript.
 *
 * @param props - The content and its fallback.
 *
 * @example
 * const view = <WhenVisible fallback={<Skeleton />}><Comments /></WhenVisible>
 */
export function WhenVisible({ fallback, children }: WhenVisibleProps) {
  const fallbackReference = useRef<FragmentInstance>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(function () {
    const observer = new IntersectionObserver(function (entries) {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        // Not a transition: each would wait for the animation of the one before it,
        // and so would what the content loads.
        setIsVisible(true)
      }
    })

    fallbackReference.current?.observeUsing(observer)

    return () => observer.disconnect()
  }, [])

  return isVisible ? children : <Fragment ref={fallbackReference}>{fallback}</Fragment>
}
