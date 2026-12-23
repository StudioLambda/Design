import { type ComponentProps } from 'react'
import { Icon } from 'design:components/Icon'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Step.module.css'

/**
 * Props for the Step component, extending the native `<li>` attributes,
 * including `ref`. Its name goes in `children`: a text, or a native link
 * or button around it for a step that can be gone back to.
 *
 * @example
 * const props: StepProps = { state: 'current', children: 'Address' }
 * const view = <Step {...props} />
 */
export interface StepProps extends ComponentProps<'li'> {
  /**
   * Whether it is behind, the one to do now, or ahead. One step at most is
   * `current`, which screen readers say. Defaults to `coming`.
   *
   * @example
   * const view = <Step state="current">Address</Step>
   */
  readonly state?: 'done' | 'current' | 'coming'

  /**
   * What the check of a step that is done says to screen readers. It is
   * not shown. Defaults to `Done`.
   *
   * @example
   * const view = <Step state="done" doneLabel="Fet">Cistella</Step>
   */
  readonly doneLabel?: string
}

/**
 * Renders one step of a Stepper, with its number, or a check once it is
 * done. A link or a button in it covers all of the step.
 *
 * @param props - Native `<li>` attributes and the state.
 *
 * @example
 * const view = <Step state="done"><a href="/cart/">Cart</a></Step>
 */
export function Step({
  state = 'coming',
  doneLabel = 'Done',
  className,
  children,
  ...props
}: StepProps) {
  return (
    <li
      className={joinClassNames(styles.root, className)}
      data-state={state}
      aria-current={state === 'current' ? 'step' : undefined}
      {...props}>
      <span className={styles.marker} aria-hidden="true">
        {state === 'done' && <Icon path="m4 9.5 3.5 3.5L14 5.5" />}
      </span>
      <span className={styles.label}>
        {children}
        {state === 'done' && <span className={styles.spoken}> ({doneLabel})</span>}
      </span>
    </li>
  )
}
