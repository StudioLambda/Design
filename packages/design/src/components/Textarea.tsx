'use client'

import { use, type ComponentProps, type CSSProperties } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import controlStyles from './Control.module.css'
import styles from './Textarea.module.css'

/**
 * Props for the Textarea component, extending the native textarea
 * attributes, including `ref`. `rows` is the least height, and defaults
 * to 3.
 *
 * @example
 * const props: TextareaProps = { rows: 5, maxLength: 500 }
 * const view = <Textarea {...props} />
 */
export interface TextareaProps extends ComponentProps<'textarea'> {
  /**
   * How large its text and the room around it are. Defaults to `medium`.
   *
   * @example
   * const view = <Textarea size="small" aria-label="Note" />
   */
  readonly size?: 'small' | 'medium' | 'large'
}

/**
 * Renders a native textarea, as wide as its parent, that grows with its
 * text. In a browser without `field-sizing` it keeps the height of `rows`
 * and scrolls. Inside a Field it is connected as Input is.
 *
 * @param props - Native textarea attributes.
 *
 * @example
 * const view = (
 *   <Field label="Message" name="message">
 *     <Textarea />
 *   </Field>
 * )
 */
export function Textarea({ size = 'medium', rows = 3, className, style, ...props }: TextareaProps) {
  const field = use(FieldContext)
  // `field-sizing` ignores `rows`, so the stylesheet applies it.
  const resolvedStyle = { '--_rows': rows, ...style } as CSSProperties

  return (
    <textarea
      {...field?.control}
      data-size={size}
      rows={rows}
      className={joinClassNames(joinClassNames(controlStyles.root, styles.root), className)}
      style={resolvedStyle}
      {...props}
    />
  )
}
