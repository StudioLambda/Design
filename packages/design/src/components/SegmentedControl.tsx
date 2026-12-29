'use client'

import {
  type CSSProperties,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { BusyLabel } from 'design:components/BusyLabel'
import { Highlight } from 'design:components/Highlight'
import { HoverFill } from 'design:components/HoverFill'
import { useFormReset } from 'design:hooks/useFormReset'
import { useSavedValue } from 'design:hooks/useSavedValue'
import { joinClassNames } from 'design:joinClassNames'
import styles from './SegmentedControl.module.css'

/**
 * One choice of a SegmentedControl.
 *
 * @example
 * const option: SegmentedControlOption = { value: 'week', label: 'Week' }
 */
export interface SegmentedControlOption {
  /**
   * Identifies the option, and is what a form submits. Unique in the
   * control.
   *
   * @example
   * const option: SegmentedControlOption = { value: 'week', label: 'Week' }
   */
  readonly value: string

  /**
   * What the option shows, which also names it. Keep it to a word or
   * two, since every option gets the same width.
   *
   * @example
   * const option: SegmentedControlOption = { value: 'week', label: 'Week' }
   */
  readonly label: ReactNode

  /**
   * Whether the option cannot be chosen. Defaults to `false`. To disable
   * the whole control, set `disabled` on it.
   *
   * @example
   * const option: SegmentedControlOption = { value: 'year', label: 'Year', disabled: true }
   */
  readonly disabled?: boolean
}

/**
 * Props for the SegmentedControl component, extending the native
 * fieldset attributes, including `ref`. Name the control with
 * `aria-label` or `aria-labelledby`. With a `name`, it submits its value
 * in a form.
 *
 * @example
 * const props: SegmentedControlProps = {
 *   'aria-label': 'Range',
 *   options: [
 *     { value: 'day', label: 'Day' },
 *     { value: 'week', label: 'Week' },
 *   ],
 * }
 * const view = <SegmentedControl {...props} />
 */
export interface SegmentedControlProps extends Omit<
  ComponentProps<'fieldset'>,
  'children' | 'defaultValue' | 'onChange'
> {
  /**
   * The choices, in order. Best between two and five.
   *
   * @example
   * const view = <SegmentedControl aria-label="Range" options={ranges} />
   */
  readonly options: readonly SegmentedControlOption[]

  /**
   * How large it looks. Use `small` beside the title of a card, where it
   * can still be pressed over 44px, so leave 12px above and below it.
   * Defaults to `medium`.
   *
   * @example
   * const view = <SegmentedControl size="small" aria-label="Range" options={ranges} />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The chosen value, when the caller keeps it. Change it in `onChange`
   * or in `action`. Leave it out to let the control keep its own.
   *
   * @example
   * const view = <SegmentedControl options={ranges} value={range} onChange={setRange} />
   */
  readonly value?: string

  /**
   * The value chosen at first, when the control keeps its own. Defaults
   * to that of the first option.
   *
   * @example
   * const view = <SegmentedControl options={ranges} defaultValue="week" />
   */
  readonly defaultValue?: string

  /**
   * Called with every new value, including the one that a form reset
   * goes back to.
   *
   * @example
   * const view = <SegmentedControl options={ranges} value={range} onChange={setRange} />
   */
  readonly onChange?: (value: string) => void

  /**
   * Runs inside a transition with each value the visitor picks. The
   * choice shows at once, and the control has `aria-busy` until the
   * promise settles. No other option can be picked meanwhile. Accepts
   * a Server Function. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <SegmentedControl options={ranges} action={saveRange} />
   */
  readonly action?: (value: string) => Promise<void>
}

/**
 * Picks one of a few options, all of them visible. The options are
 * native radio inputs, so the arrow keys, form submission and the
 * announcement by screen readers come from the browser.
 *
 * The server HTML already shows the choice. For more options than fit
 * in a row, use a select. To switch between views of a page, use Tabs.
 *
 * @param props - Native fieldset attributes, the options and the value.
 *
 * @example
 * const ranges = [
 *   { value: 'day', label: 'Day' },
 *   { value: 'week', label: 'Week' },
 * ]
 * const view = <SegmentedControl aria-label="Range" options={ranges} defaultValue="week" />
 */
export function SegmentedControl({
  options,
  size = 'medium',
  value,
  defaultValue,
  onChange,
  action,
  name,
  className,
  style,
  ref,
  ...props
}: SegmentedControlProps) {
  const id = useId()
  const root = useRef<HTMLFieldSetElement>(null)
  const {
    value: selectedValue,
    setValue,
    change,
    isPending,
  } = useSavedValue({
    value,
    defaultValue: defaultValue ?? options[0]?.value ?? '',
    onChange,
    action,
  })

  // What the inputs go back to when their form is reset.
  const [initialValue] = useState(selectedValue)

  useImperativeHandle(ref, () => root.current as HTMLFieldSetElement)
  useFormReset(root, () => setValue(initialValue))

  function onSelect(event: ChangeEvent<HTMLInputElement>) {
    change(event.currentTarget.value)
  }

  return (
    <fieldset
      ref={root}
      className={joinClassNames(styles.root, className)}
      style={{ '--_count': options.length, ...style } as CSSProperties}
      data-size={size}
      aria-busy={isPending}
      {...props}>
      <HoverFill />
      {options.map((option) => (
        <label key={option.value} className={styles.item}>
          <input
            type="radio"
            className={styles.input}
            name={name ?? id}
            value={option.value}
            disabled={option.disabled}
            aria-disabled={isPending || undefined}
            checked={option.value === selectedValue}
            onChange={onSelect}
          />
          {option.value === selectedValue && <Highlight layoutId={id} />}
          <BusyLabel className={styles.label} isBusy={isPending && option.value === selectedValue}>
            {option.label}
          </BusyLabel>
        </label>
      ))}
    </fieldset>
  )
}
