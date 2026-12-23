'use client'

import { use, type ComponentProps } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import controlStyles from './Control.module.css'
import styles from './Select.module.css'

/**
 * Props for the Select component, extending the native select
 * attributes, including `ref`. It is always a closed list with one
 * choice, so `multiple` and `size` are not accepted.
 *
 * @example
 * const props: SelectProps = { defaultValue: 'ca', children: <option value="ca">Català</option> }
 * const view = <Select {...props} />
 */
export interface SelectProps extends Omit<ComponentProps<'select'>, 'multiple' | 'size'> {}

/**
 * Renders a native select, as wide as its parent, with `<option>` and
 * `<optgroup>` as children. The list that opens is the one of the
 * system, so it suits each device. Inside a Field it is connected as
 * Input is. `className` and `style` go to the element around the select.
 *
 * To ask for a choice, start with `<option value="">` and set `required`.
 *
 * @param props - Native select attributes.
 *
 * @example
 * const view = (
 *   <Field label="Language" name="language">
 *     <Select>
 *       <option value="ca">Català</option>
 *       <option value="en">English</option>
 *     </Select>
 *   </Field>
 * )
 */
export function Select({ className, style, ...props }: SelectProps) {
  const field = use(FieldContext)

  return (
    <span className={joinClassNames(styles.root, className)} style={style}>
      <select
        {...field?.control}
        className={joinClassNames(controlStyles.root, styles.select)}
        {...props}
      />
      <svg
        className={styles.arrow}
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true">
        <path d="M5 7.25l4 4 4-4" />
      </svg>
    </span>
  )
}
