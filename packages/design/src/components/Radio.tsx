import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import choiceStyles from './Choice.module.css'
import styles from './Radio.module.css'

/**
 * Props for the Radio component, extending the native input attributes,
 * including `ref`. The label goes in `children`.
 *
 * @example
 * const props: RadioProps = { name: 'plan', value: 'free', children: 'Free' }
 * const view = <Radio {...props} />
 */
export interface RadioProps extends Omit<ComponentProps<'input'>, 'type' | 'size'> {
  /**
   * How large the button and its label are. Use `small` in a dense list or a
   * filter. On a touch screen its row stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Radio size="small" name="plan" value="free">Free</Radio>
   */
  readonly size?: 'small' | 'medium' | 'large'
}

/**
 * Renders a native radio button with its label beside it. The whole row
 * can be pressed. Radios with the same `name` in one form are one choice:
 * the browser moves between them with the arrow keys. Put them in a
 * RadioGroup, which names the choice.
 *
 * `className` and `style` go to the row, and the rest to the input. It
 * renders on the server and ships no JavaScript.
 *
 * @param props - Native input attributes and the label.
 *
 * @example
 * const view = <Radio name="plan" value="free" defaultChecked>Free</Radio>
 */
export function Radio({ size = 'medium', className, style, children, ...props }: RadioProps) {
  return (
    <label data-size={size} className={joinClassNames(choiceStyles.root, className)} style={style}>
      <input
        {...props}
        type="radio"
        className={joinClassNames(choiceStyles.control, styles.control)}
      />
      {children !== undefined && <span className={choiceStyles.label}>{children}</span>}
    </label>
  )
}
