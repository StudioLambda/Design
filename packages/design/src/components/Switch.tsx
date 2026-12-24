'use client'

import { use, useId, type ReactNode } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { useSavedCheck, type SavedCheckProps } from 'design:hooks/useSavedCheck'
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
export interface SwitchProps extends Omit<SavedCheckProps, 'type' | 'role' | 'size'> {
  /**
   * How large the switch and its label are. Use `small` in a dense list or a
   * filter. On a touch screen its row stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Switch size="small" name="texts">Send texts</Switch>
   */
  readonly size?: 'small' | 'medium' | 'large'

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
 * form, as a checkbox does. With an `action` it saves at once instead.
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
 *
 * @example
 * const view = <Switch checked={isPublic} action={savePublic}>Public profile</Switch>
 */
export function Switch({
  size = 'medium',
  hint,
  className,
  style,
  children,
  ...props
}: SwitchProps) {
  const input = useSavedCheck(props)
  const field = use(FieldContext)
  const hintId = useId()
  const descriptions = [hint === undefined ? undefined : hintId, field?.control['aria-describedby']]

  return (
    <div className={className} style={style}>
      <label data-size={size} className={choiceStyles.root}>
        <input
          {...field?.control}
          aria-describedby={descriptions.filter(Boolean).join(' ') || undefined}
          {...input}
          type="checkbox"
          role="switch"
          className={joinClassNames(choiceStyles.control, styles.control)}
        />
        {children !== undefined && <span className={choiceStyles.label}>{children}</span>}
      </label>
      {hint !== undefined && (
        <span id={hintId} data-size={size} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  )
}
