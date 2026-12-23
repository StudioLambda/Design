'use client'

import { motion, MotionConfig } from 'motion/react'
import { glide } from 'design:springs'
import styles from './Highlight.module.css'

/**
 * Props for the Highlight component.
 *
 * @example
 * const props: HighlightProps = { layoutId: 'view' }
 */
export interface HighlightProps {
  /**
   * Shared by the highlights of one group, and unique on the page. Build
   * it from `useId`, or two groups trade their highlights.
   *
   * @example
   * const view = <Highlight layoutId={id} />
   */
  readonly layoutId: string

  /**
   * Radius of its corners, in pixels. Defaults to 8, that of
   * `--λ-radius-small`. Motion keeps corners round while the size
   * changes, but only when it gets the radius as a number.
   *
   * @example
   * const view = <Highlight layoutId={id} radius={12} />
   */
  readonly radius?: number
}

/**
 * Marks the selected item of a group. Render it only inside that item.
 * When it goes from one item to another, it slides there on a spring,
 * and jumps when the visitor prefers reduced motion. It is ordinary
 * markup in the server HTML, so the selection shows before hydration.
 *
 * It covers the item, which has to be positioned, and paints behind the
 * labels of the whole group, which has to set `isolation: isolate`. The
 * group can set `--_highlight` and `--_highlight-inset`. It is internal:
 * Header, SegmentedControl and Tabs share it.
 *
 * @param props - The identity of the group and the radius.
 *
 * @example
 * const view = <span>{isSelected && <Highlight layoutId={id} />}Week</span>
 */
export function Highlight({ layoutId, radius = 8 }: HighlightProps) {
  return (
    <MotionConfig transition={glide} reducedMotion="user">
      <motion.span layoutId={layoutId} className={styles.root} style={{ borderRadius: radius }} />
    </MotionConfig>
  )
}
