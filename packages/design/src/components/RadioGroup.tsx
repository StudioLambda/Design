'use client'

import { use, type ComponentProps, type ReactNode } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import styles from './RadioGroup.module.css'

/**
 * Props for the RadioGroup component, extending the native fieldset
 * attributes, including `ref`. The Radio components go in `children`.
 *
 * @example
 * const props: RadioGroupProps = { legend: 'Plan', children: <Radio name="plan">Free</Radio> }
 * const view = <RadioGroup {...props} />
 */
export interface RadioGroupProps extends ComponentProps<'fieldset'> {
  /**
   * Names the choice. Leave it out inside a Field with a `label`, which
   * then names it.
   *
   * @example
   * const view = <RadioGroup legend="Plan"><Radio name="plan">Free</Radio></RadioGroup>
   */
  readonly legend?: ReactNode
}

/**
 * Renders a native fieldset that names a set of Radio components.
 * `disabled` disables them all. Give the same `name` to each radio, and
 * `required` to have the browser ask for a choice.
 *
 * Inside a Field it takes its label, hint and error from there.
 *
 * @param props - Native fieldset attributes and the legend.
 *
 * @example
 * const view = (
 *   <RadioGroup legend="Plan">
 *     <Radio name="plan" value="free" defaultChecked>Free</Radio>
 *     <Radio name="plan" value="team">Team</Radio>
 *   </RadioGroup>
 * )
 */
export function RadioGroup({ legend, className, children, ...props }: RadioGroupProps) {
  const field = use(FieldContext)

  return (
    <fieldset
      // The plain role of a fieldset cannot be required or invalid.
      role="radiogroup"
      aria-labelledby={legend === undefined ? field?.labelId : undefined}
      aria-describedby={field?.control['aria-describedby']}
      aria-invalid={field?.control['aria-invalid']}
      aria-required={field?.control.required}
      className={joinClassNames(styles.root, className)}
      {...props}>
      {legend !== undefined && <legend className={styles.legend}>{legend}</legend>}
      {children}
    </fieldset>
  )
}
