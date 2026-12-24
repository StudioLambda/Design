'use client'

import { use, type ComponentProps, type ReactNode } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import controlStyles from './Control.module.css'
import styles from './Input.module.css'

/**
 * Props for the Input component, extending the native input attributes,
 * including `ref`.
 *
 * @example
 * const props: InputProps = { type: 'email', autoComplete: 'email' }
 * const view = <Input {...props} />
 */
export interface InputProps extends Omit<ComponentProps<'input'>, 'size'> {
  /**
   * How large it is: 32px high for `small`, such as a filter above a table,
   * 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Input size="small" type="search" aria-label="Search" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * Icon at the start, such as a magnifier in a search. Draw it in
   * `currentColor`, 18px wide. It is hidden from screen readers and is no
   * label. With one, `className` and `style` go on the element around both.
   * Defaults to none.
   *
   * @example
   * const view = <Input type="search" aria-label="Search" icon={<SearchIcon />} />
   */
  readonly icon?: ReactNode
}

/**
 * Renders a native input, as wide as its parent. Inside a Field it takes
 * its `id`, `name`, `required`, description and invalid state from there.
 * A prop set here wins, but leave the `id` to the field, since its label
 * points at the one it gives. Outside a Field, name it with a label or
 * `aria-label`.
 *
 * Native validation shows once the person has had a chance to answer. With
 * the type `search`, browsers that have a button to clear it show it.
 *
 * @param props - Native input attributes and the icon.
 *
 * @example
 * const view = (
 *   <Field label="Email" name="email">
 *     <Input type="email" />
 *   </Field>
 * )
 */
export function Input({ size = 'medium', icon, className, style, ...props }: InputProps) {
  const field = use(FieldContext)

  if (!icon) {
    return (
      <input
        {...field?.control}
        data-size={size}
        className={joinClassNames(controlStyles.root, className)}
        style={style}
        {...props}
      />
    )
  }

  return (
    <span className={joinClassNames(styles.root, className)} style={style}>
      <input
        {...field?.control}
        data-size={size}
        className={joinClassNames(controlStyles.root, styles.input)}
        {...props}
      />
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </span>
  )
}
