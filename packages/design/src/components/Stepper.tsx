import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Stepper.module.css'

/**
 * Props for the Stepper component, extending the native `<ol>`
 * attributes, including `ref`. Each child is a Step. Name it with
 * `aria-label`.
 *
 * @example
 * const props: StepperProps = { 'aria-label': 'Checkout', children: <Step>Address</Step> }
 * const view = <Stepper {...props} />
 */
export interface StepperProps extends ComponentProps<'ol'> {}

/**
 * Renders the steps of something that is done in order, and which one it
 * is at. They go side by side with at least 32rem of room, and below each
 * other with less. For what already happened, with its times, use a
 * Timeline.
 *
 * It holds no state: the caller says how each Step is, so it renders on
 * the server and can follow the address of the page.
 *
 * @param props - Native list attributes and the steps.
 *
 * @example
 * const view = (
 *   <Stepper aria-label="Checkout">
 *     <Step state="done"><a href="/cart/">Cart</a></Step>
 *     <Step state="current">Address</Step>
 *     <Step>Payment</Step>
 *   </Stepper>
 * )
 */
export function Stepper({ className, ...props }: StepperProps) {
  return (
    <div className={styles.root}>
      <ol className={joinClassNames(styles.list, className)} {...props} />
    </div>
  )
}
