import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './ScrollArea.module.css'

/**
 * Props for the ScrollArea component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: ScrollAreaProps = { label: 'Release notes', size: 'medium' }
 * const view = <ScrollArea {...props} />
 */
export interface ScrollAreaProps extends ComponentProps<'div'> {
  /**
   * Name for screen readers. Anyone can move the focus here, so it has
   * to say what this is.
   *
   * @example
   * const view = <ScrollArea label="Release notes" size="small" />
   */
  readonly label: string

  /**
   * Direction it scrolls in. Defaults to `column`.
   *
   * @example
   * const view = <ScrollArea label="Photographs" direction="row" />
   */
  readonly direction?: 'column' | 'row'

  /**
   * The height it scrolls from: 15rem, 20rem or 30rem. Defaults to the
   * height of its parent, which then has to have one.
   *
   * @example
   * const view = <ScrollArea label="Release notes" size="large" />
   */
  readonly size?: 'small' | 'medium' | 'large'
}

/**
 * Renders a region that scrolls on its own, and fades on the side that
 * has more. Tab goes to it, and then the arrow keys scroll it.
 *
 * The fade is CSS alone. A browser without scroll-driven animations
 * shows no fade, and scrolls the same. It fades everything in it, so a
 * bar that sticks to its start does not belong here.
 *
 * Table scrolls by itself, and so does the page of an AppShell.
 *
 * @param props - Native `div` attributes, name, direction and height.
 *
 * @example
 * const view = (
 *   <ScrollArea label="Release notes" size="medium">
 *     <Text>Everything that changed.</Text>
 *   </ScrollArea>
 * )
 */
export function ScrollArea({
  label,
  direction = 'column',
  size,
  className,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={joinClassNames(styles.root, className)}
      data-direction={direction}
      data-size={size}
      {...props}
    />
  )
}
