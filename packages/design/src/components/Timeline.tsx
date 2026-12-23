import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Timeline.module.css'

/**
 * Props for the Timeline component, extending the native `<ol>`
 * attributes, including `ref`. Each child is an Item with `as="li"`.
 *
 * @example
 * const props: TimelineProps = { children: <Item as="li" title="Order placed" /> }
 * const view = <Timeline {...props} />
 */
export interface TimelineProps extends ComponentProps<'ol'> {
  /**
   * Which way time goes. A `horizontal` one keeps the markers on one line
   * and scrolls when its events do not fit. It takes focus, so the arrow
   * keys scroll it: name it with `aria-label`. Defaults to `vertical`.
   *
   * @example
   * const view = (
   *   <Timeline orientation="horizontal" aria-label="Delivery">
   *     <Item as="li" title="Order placed" />
   *   </Timeline>
   * )
   */
  readonly orientation?: 'vertical' | 'horizontal'
}

/**
 * Renders events in order, with a line from each to the next. The media of
 * an Item is its marker, which can be an icon or a small Avatar, and an
 * Item without one gets a dot. Put the time in its `actions`, and what
 * happened in its `description`.
 *
 * @param props - Native list attributes, the events and the orientation.
 *
 * @example
 * const view = (
 *   <Timeline>
 *     <Item as="li" title="Order placed" actions={<time dateTime="2026-12-21">21 Dec</time>} />
 *     <Item as="li" title="On its way" actions={<time dateTime="2026-12-23">23 Dec</time>} />
 *   </Timeline>
 * )
 */
export function Timeline({ orientation = 'vertical', className, ...props }: TimelineProps) {
  return (
    <ol
      className={joinClassNames(styles.root, className)}
      data-orientation={orientation}
      tabIndex={orientation === 'horizontal' ? 0 : undefined}
      {...props}
    />
  )
}
