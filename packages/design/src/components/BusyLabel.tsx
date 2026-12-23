import { type ComponentProps } from 'react'
import { Spinner } from 'design:components/Spinner'
import { joinClassNames } from 'design:joinClassNames'
import styles from './BusyLabel.module.css'

/**
 * Props for the BusyLabel component, extending the native `span`
 * attributes.
 */
export interface BusyLabelProps extends ComponentProps<'span'> {
  /**
   * Whether the spinner covers the label.
   */
  readonly isBusy: boolean
}

/**
 * Renders the label of a control, and a spinner over it while the control
 * is busy. The label keeps its size and stays the accessible name. It is
 * internal: Button and SegmentedControl share it.
 *
 * Its parent has to be a flex container with a `position`, whose
 * alignment and gap the label takes.
 *
 * @param props - Native `span` attributes and whether it is busy.
 */
export function BusyLabel({ isBusy, className, ...props }: BusyLabelProps) {
  return (
    <>
      <span
        {...props}
        className={joinClassNames(styles.label, className)}
        data-busy={isBusy || undefined}
      />
      {/* A wrapper, because Spinner sets its own position and size. */}
      {isBusy && (
        <span className={styles.spinner}>
          <Spinner />
        </span>
      )}
    </>
  )
}
