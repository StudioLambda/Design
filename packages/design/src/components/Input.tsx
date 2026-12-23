'use client'

import { use, type ComponentProps } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Control.module.css'

/**
 * Props for the Input component, extending the native input attributes,
 * including `ref`.
 *
 * @example
 * const props: InputProps = { type: 'email', autoComplete: 'email' }
 * const view = <Input {...props} />
 */
export interface InputProps extends ComponentProps<'input'> {}

/**
 * Renders a native input, as wide as its parent. Inside a Field it takes
 * its `id`, `name`, `required`, description and invalid state from there.
 * A prop set here wins, but leave the `id` to the field, since its label
 * points at the one it gives. Outside a Field, name it with a label or
 * `aria-label`.
 *
 * Native validation shows once the person has had a chance to answer.
 *
 * @param props - Native input attributes.
 *
 * @example
 * const view = (
 *   <Field label="Email" name="email">
 *     <Input type="email" />
 *   </Field>
 * )
 */
export function Input({ className, ...props }: InputProps) {
  const field = use(FieldContext)

  return <input {...field?.control} className={joinClassNames(styles.root, className)} {...props} />
}
