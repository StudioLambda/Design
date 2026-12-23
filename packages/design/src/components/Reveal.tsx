import { Suspense, ViewTransition, type ReactNode } from 'react'
import styles from './Reveal.module.css'

/**
 * Props for the Reveal component. It renders no element of its own, so
 * it takes no attributes.
 *
 * @example
 * const props: RevealProps = { fallback: <Skeleton />, children: <Article /> }
 * const view = <Reveal {...props} />
 */
export interface RevealProps {
  /**
   * What to show while the content waits. Give it the size of the
   * content, so nothing moves when it arrives.
   *
   * @example
   * const view = <Reveal fallback={<Skeleton />}><Article /></Reveal>
   */
  readonly fallback: ReactNode

  /**
   * What to show once nothing in it suspends any more.
   *
   * @example
   * const view = <Reveal fallback={<Skeleton />}><Article /></Reveal>
   */
  readonly children: ReactNode
}

/**
 * Renders a Suspense boundary that fades its fallback out and its
 * content in. Later updates to the content do not animate. Browsers
 * without view transitions swap the two at once.
 *
 * Both sides need an element for the animation to hold on to, because
 * React does not animate bare text.
 *
 * As with any Suspense boundary, a transition that makes the content
 * wait again keeps the old content on screen. Change the `key` to show
 * the fallback instead.
 *
 * @param props - The content and its fallback.
 *
 * @example
 * const view = (
 *   <Reveal fallback={<Skeleton shape="block" style={{ height: 160 }} />}>
 *     <Article />
 *   </Reveal>
 * )
 */
export function Reveal({ fallback, children }: RevealProps) {
  return (
    <Suspense
      fallback={
        <ViewTransition default="none" exit={styles.leave}>
          {fallback}
        </ViewTransition>
      }>
      <ViewTransition default="none" enter={styles.enter}>
        {children}
      </ViewTransition>
    </Suspense>
  )
}
