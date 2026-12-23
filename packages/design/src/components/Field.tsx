'use client'

import { use, useId, type ComponentProps, type ReactNode } from 'react'
import { FieldContext, FormErrorsContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Field.module.css'

/**
 * Props for the Field component, extending the native div attributes,
 * including `ref`. The one control of the field goes in `children`.
 *
 * @example
 * const props: FieldProps = { label: 'Email', name: 'email', children: <Input type="email" /> }
 * const view = <Field {...props} />
 */
export interface FieldProps extends ComponentProps<'div'> {
  /**
   * Names the control. Leave it out for a control with a label of its
   * own, such as a Checkbox or a RadioGroup with a `legend`.
   *
   * @example
   * const view = <Field label="Email"><Input type="email" /></Field>
   */
  readonly label?: ReactNode

  /**
   * Help that is always there. Screen readers read it after the label.
   *
   * @example
   * const view = <Field label="Password" hint="At least 12 characters"><Input /></Field>
   */
  readonly hint?: ReactNode

  /**
   * What is wrong and how to put it right. It marks the control as
   * invalid, and is announced when it appears. Defaults to the error
   * that the Form around has for `name`.
   *
   * @example
   * const view = <Field label="Email" error="Enter your email"><Input /></Field>
   */
  readonly error?: ReactNode

  /**
   * Name of the control in the submitted data, and of its error in the
   * Form. Each Radio of a RadioGroup still needs its own `name`.
   *
   * @example
   * const view = <Field label="Email" name="email"><Input type="email" /></Field>
   */
  readonly name?: string

  /**
   * Makes the control required and marks the label with an asterisk.
   *
   * @example
   * const view = <Field label="Email" required><Input type="email" /></Field>
   */
  readonly required?: boolean
}

/**
 * Renders a control with its label, hint and error, and connects them
 * through context, so nobody writes an `id`. The control can be an Input,
 * Textarea, Select, Checkbox or RadioGroup, rendered on the server or in
 * the browser. Props set on the control win.
 *
 * A Switch is always valid and brings its own label and hint, so it goes
 * without a Field.
 *
 * @param props - The texts of the field, and native div attributes.
 *
 * @example
 * const view = (
 *   <Field label="Email" name="email" hint="We only use it to sign you in" required>
 *     <Input type="email" autoComplete="email" />
 *   </Field>
 * )
 */
export function Field({
  label,
  hint,
  error,
  name,
  required,
  className,
  children,
  ...props
}: FieldProps) {
  const id = useId()
  const formErrors = use(FormErrorsContext)
  const resolvedError = error ?? (name === undefined ? undefined : formErrors[name])

  const labelId = label ? `${id}-label` : undefined
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = resolvedError ? `${id}-error` : undefined

  const value = {
    labelId,
    control: {
      id,
      name,
      required,
      'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
      'aria-invalid': errorId === undefined ? undefined : (true as const),
    },
  }

  return (
    <div className={joinClassNames(styles.root, className)} {...props}>
      {(labelId ?? hintId) !== undefined && (
        <div className={styles.text}>
          {labelId !== undefined && (
            <label id={labelId} htmlFor={id} className={styles.label}>
              {label}
              {required && <span aria-hidden="true"> *</span>}
            </label>
          )}
          {hintId !== undefined && (
            <div id={hintId} className={styles.hint}>
              {hint}
            </div>
          )}
        </div>
      )}
      <FieldContext value={value}>{children}</FieldContext>
      {/* Always there, because a live region announces only what is added to it. */}
      <div aria-live="polite">
        {errorId !== undefined && (
          <div id={errorId} className={styles.error}>
            <svg
              className={styles.icon}
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true">
              <circle cx="9" cy="9" r="7" />
              <path d="M9 5.5v4M9 12.4v.1" />
            </svg>
            <span>{resolvedError}</span>
          </div>
        )}
      </div>
    </div>
  )
}
