'use client'

import { use, useLayoutEffect, useRef } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { useSavedCheck, type SavedCheckProps } from 'design:hooks/useSavedCheck'
import { joinClassNames } from 'design:joinClassNames'
import choiceStyles from './Choice.module.css'
import styles from './Checkbox.module.css'

/**
 * Props for the Checkbox component, extending the native input
 * attributes, including `ref`. The label goes in `children`.
 *
 * @example
 * const props: CheckboxProps = { name: 'terms', children: 'I accept the terms' }
 * const view = <Checkbox {...props} />
 */
export interface CheckboxProps extends Omit<SavedCheckProps, 'type' | 'size'> {
  /**
   * How large the box and its label are. Use `small` in a dense list or a
   * filter. On a touch screen its row stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Checkbox size="small" name="late">Late</Checkbox>
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * Shows a dash in place of the check, for a parent whose children are
   * only partly checked. It changes the look and not the submitted value.
   * A press clears it in the browser, so update it when that happens.
   * Defaults to `false`.
   *
   * @example
   * const view = <Checkbox indeterminate>All projects</Checkbox>
   */
  readonly indeterminate?: boolean
}

/**
 * Renders a native checkbox with its label beside it. The whole row can
 * be pressed. It submits with a plain form, as `on` unless it has a
 * `value`. With an `action` it saves at once instead. Without `children`,
 * name it with `aria-label`.
 *
 * `className` and `style` go to the row, and the rest to the input.
 * Inside a Field it takes the error, the hint and `required` from there.
 *
 * @param props - Native input attributes, the label and the partial state.
 *
 * @example
 * const view = <Checkbox name="terms" required>I accept the terms</Checkbox>
 */
export function Checkbox({
  size = 'medium',
  indeterminate = false,
  className,
  style,
  children,
  ...props
}: CheckboxProps) {
  const input = useSavedCheck(props)
  const field = use(FieldContext)
  const row = useRef<HTMLLabelElement>(null)

  // HTML has no attribute for it, only a property. The row has the
  // reference, because the one of the input belongs to the caller.
  useLayoutEffect(
    function () {
      const box = row.current?.querySelector('input')

      if (box) {
        box.indeterminate = indeterminate
      }
    },
    [indeterminate]
  )

  return (
    <label
      ref={row}
      data-size={size}
      className={joinClassNames(choiceStyles.root, className)}
      style={style}>
      <input
        {...field?.control}
        {...input}
        type="checkbox"
        className={joinClassNames(choiceStyles.control, styles.control)}
      />
      {children !== undefined && <span className={choiceStyles.label}>{children}</span>}
    </label>
  )
}
