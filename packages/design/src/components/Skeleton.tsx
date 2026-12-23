import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Skeleton.module.css'

/**
 * Props for the Skeleton component, extending the native span
 * attributes, including `ref`. It has no content of its own, so
 * `children` are not expected.
 *
 * @example
 * const props: SkeletonProps = { shape: 'block', style: { height: 160 } }
 * const view = <Skeleton {...props} />
 */
export interface SkeletonProps extends ComponentProps<'span'> {
  /**
   * What it stands in for. A `line` is as tall as a line of the text
   * around it, and draws a bar about as tall as the letters. A `block`
   * fills the size that `className` or `style` gives it, and has no
   * height without one. Defaults to `line`.
   *
   * @example
   * const view = <Skeleton shape="block" style={{ aspectRatio: '3 / 2' }} />
   */
  readonly shape?: 'line' | 'block'
}

/**
 * Renders a quiet placeholder for content that is on its way. Give it
 * the size of that content, so nothing moves when it arrives. It is as
 * wide as its parent until `className` or `style` says otherwise.
 *
 * Put a line inside the component that will hold the text, such as Text
 * or Heading, and it follows the font size and line height there.
 *
 * It is hidden from screen readers. When people have to know that they
 * are waiting, say so in words nearby.
 *
 * @param props - Native span attributes and the shape.
 *
 * @example
 * const view = (
 *   <Text>
 *     <Skeleton style={{ width: '60%' }} />
 *   </Text>
 * )
 */
export function Skeleton({ shape = 'line', className, ...props }: SkeletonProps) {
  return (
    <span
      className={joinClassNames(styles.root, className)}
      data-shape={shape}
      aria-hidden="true"
      {...props}
    />
  )
}
