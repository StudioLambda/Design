'use client'

import {
  Fragment,
  Suspense,
  useDeferredValue,
  useState,
  type FragmentInstance,
  type ReactNode,
} from 'react'
import styles from './Reveal.module.css'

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
 * Renders its fallback until that is scrolled into view and the children
 * are ready, and then fades those in. It does so in CSS, because a view
 * transition paints over the page, and stays behind when that scrolls.
 * It is internal, and apart from Reveal so that only a `lazy` one sends
 * JavaScript.
 *
 * @param props - The content and its fallback.
 *
 * @example
 * const view = <WhenVisible fallback={<Skeleton />}><Comments /></WhenVisible>
 */
export function WhenVisible({ fallback, children }: WhenVisibleProps) {
  const [isVisible, setIsVisible] = useState(false)
  // Later, once the content is ready. A transition would wait for the actions of the app as well.
  const isShown = useDeferredValue(isVisible)

  function observe(fragment: FragmentInstance | null) {
    const observer = new IntersectionObserver(function (entries) {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        setIsVisible(true)
      }
    })

    fragment?.observeUsing(observer)

    return () => observer.disconnect()
  }

  return (
    <Suspense fallback={fallback}>
      {isShown ? (
        <div className={styles.lazy} data-lazy>
          {children}
        </div>
      ) : (
        <Fragment ref={observe}>{fallback}</Fragment>
      )}
    </Suspense>
  )
}
