import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './CheckList.module.css'

/**
 * Props for the CheckList component, extending the native `ul`
 * attributes, including `ref`. Each child is an `li`.
 *
 * @example
 * const props: CheckListProps = { children: <li>Photos on arrival</li> }
 * const view = <CheckList {...props} />
 */
export interface CheckListProps extends ComponentProps<'ul'> {}

/**
 * Renders a list with a tick in front of each item, for what is included
 * in something, such as a plan. The ticks are only drawn, so say in the
 * text around it that these are included. For things that a person ticks
 * off, use Checkbox.
 *
 * @param props - Native `ul` attributes.
 *
 * @example
 * const view = (
 *   <CheckList>
 *     <li>30 tickets a month</li>
 *     <li>Photos on arrival</li>
 *   </CheckList>
 * )
 */
export function CheckList({ className, ...props }: CheckListProps) {
  // Safari takes the role away from a list without markers.
  return <ul role="list" className={joinClassNames(styles.root, className)} {...props} />
}
