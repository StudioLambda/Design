'use client'

import { use, useId, type ComponentProps, type ReactNode } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { joinClassNames } from 'design:joinClassNames'
import choiceStyles from './Choice.module.css'
import styles from './Switch.module.css'

/**
 * Props for the Switch component, extending the native input attributes,
 * including `ref`. The label goes in `children`.
 *
 * @example
 * const props: SwitchProps = { name: 'digest', children: 'Weekly summary' }
 * const view = <Switch {...props} />
 */
export interface SwitchProps extends Omit<ComponentProps<'input'>, 'type' | 'role'> {
  /**
   * What the setting does, below the label. Screen readers read it after
   * the label.
   *
   * @example
   * const view = <Switch hint="One email every Monday">Weekly summary</Switch>
   */
  readonly hint?: ReactNode
}

/**
 * Renders a native checkbox that reads and looks like a switch, with its
 * label beside it. The whole row can be pressed. It submits with a plain
 * form, as a checkbox does. To save at once, use ActionSwitch.
 *
 * Inside a Field it takes the name, the hint, the error and `required`
 * from there. Without `children`, name it with the label of the Field or
 * with `aria-label`. `className` and `style` go to the outer element, and
 * the rest to the input.
 *
 * @param props - Native input attributes, the label and the hint.
 *
 * @example
 * const view = <Switch name="digest" defaultChecked>Weekly summary</Switch>
 */
export function Switch({ hint, className, style, children, ...props }: SwitchProps) {
  const field = use(FieldContext)
  const hintId = useId()
  const descriptions = [hint === undefined ? undefined : hintId, field?.control['aria-describedby']]

  return (
    <div className={className} style={style}>
      <label className={choiceStyles.root}>
        <input
          {...field?.control}
          aria-describedby={descriptions.filter(Boolean).join(' ') || undefined}
          {...props}
          type="checkbox"
          role="switch"
          className={joinClassNames(choiceStyles.control, styles.control)}
        />
        {children !== undefined && <span className={choiceStyles.label}>{children}</span>}
      </label>
      {hint !== undefined && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  )
}
