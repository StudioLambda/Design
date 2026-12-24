'use client'

import { use, type ChangeEvent, type ComponentProps } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { Icon } from 'design:components/Icon'
import { Spinner } from 'design:components/Spinner'
import { useSavedValue } from 'design:hooks/useSavedValue'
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
export interface SelectProps extends Omit<
  ComponentProps<'select'>,
  'multiple' | 'size' | 'value' | 'defaultValue'
> {
  /**
   * How large it is: 32px high for `small`, such as a filter above a table,
   * 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Select size="small" aria-label="Hut">{options}</Select>
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The value of the chosen option, when the caller keeps it.
   *
   * @example
   * const view = <Select value={role} onChange={onRoleChange}>{roles}</Select>
   */
  readonly value?: string

  /**
   * The value of the option chosen at first, when the browser keeps it.
   * Defaults to that of the first option.
   *
   * @example
   * const view = <Select defaultValue="editor">{roles}</Select>
   */
  readonly defaultValue?: string

  /**
   * Saves the value as soon as another option is chosen, inside a
   * transition. A spinner takes the place of the arrow, and no other
   * option can be chosen until the promise settles. Accepts a Server
   * Function. With `value` it has to lead to a new one, or the select goes
   * back. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <Select aria-label="Role" value={role} action={saveRole}>{roles}</Select>
   */
  readonly action?: (value: string) => Promise<void>
}

/**
 * Renders a native select, as wide as its parent, with `<option>` and
 * `<optgroup>` as children. The list that opens is the one of the
 * system, so it suits each device. Inside a Field it is connected as
 * Input is. With an `action` it saves at once. `className` and `style` go to the element around the select.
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
export function Select({ size = 'medium', action, className, style, ...props }: SelectProps) {
  const field = use(FieldContext)
  const { value, change, isPending } = useSavedValue({
    value: props.value,
    defaultValue: props.defaultValue ?? '',
    action,
  })

  function onChange(event: ChangeEvent<HTMLSelectElement>) {
    if (!isPending) {
      props.onChange?.(event)
      change(event.currentTarget.value)
    }
  }

  // Without an action, the browser keeps the value.
  const saved = {
    'defaultValue': undefined,
    value,
    'aria-busy': isPending,
    'aria-disabled': isPending || props['aria-disabled'],
    onChange,
  }

  return (
    <span className={joinClassNames(styles.root, className)} style={style}>
      <select
        {...field?.control}
        data-size={size}
        className={joinClassNames(controlStyles.root, styles.select)}
        {...props}
        {...(action === undefined ? {} : saved)}
      />
      <span className={styles.arrow}>
        {isPending ? <Spinner /> : <Icon path="M5 7.25l4 4 4-4" />}
      </span>
    </span>
  )
}
