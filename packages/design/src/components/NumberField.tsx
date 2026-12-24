'use client'

import {
  useEffect,
  useEffectEvent,
  useRef,
  type ChangeEvent,
  type ComponentProps,
  type MouseEvent,
} from 'react'
import { Button } from 'design:components/Button'
import { Icon } from 'design:components/Icon'
import { Input } from 'design:components/Input'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import styles from './NumberField.module.css'

/**
 * How long a button is held before it repeats, and the pause between
 * two steps then, in milliseconds.
 */
const holdDelay = 400
const holdPause = 60

/**
 * How far the pointer drags the label for one step, in pixels.
 */
const dragDistance = 4

/**
 * Props for the NumberField component, extending the native input
 * attributes, including `ref`.
 *
 * @example
 * const props: NumberFieldProps = { name: 'guests', min: 1, defaultValue: 2 }
 * const view = <NumberField {...props} />
 */
export interface NumberFieldProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'step'
> {
  /**
   * How large it is: 32px high for `small`, such as a filter above a table,
   * 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <NumberField size="small" aria-label="People" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The number, when the caller keeps it, or `null` when there is none.
   *
   * @example
   * const view = <NumberField value={guests} onChange={setGuests} />
   */
  readonly value?: number | null

  /**
   * The first number, when the component keeps it. Resetting the form
   * goes back to it. Defaults to `null`, which is empty.
   *
   * @example
   * const view = <NumberField name="guests" defaultValue={2} />
   */
  readonly defaultValue?: number | null

  /**
   * Called with the new number, or with `null` while what is typed is
   * not one. A number can be outside the limits while it is typed.
   *
   * @example
   * const view = <NumberField value={guests} onChange={setGuests} />
   */
  readonly onChange?: (value: number | null) => void

  /**
   * How far each press goes. It also sets which numbers are valid.
   * Defaults to 1.
   *
   * @example
   * const view = <NumberField name="weight" step={0.5} />
   */
  readonly step?: number

  /**
   * Accessible name of the button that adds. Defaults to `Increase`.
   *
   * @example
   * const view = <NumberField increaseLabel="Augmenta" />
   */
  readonly increaseLabel?: string

  /**
   * Accessible name of the button that takes away. Defaults to `Decrease`.
   *
   * @example
   * const view = <NumberField decreaseLabel="Disminueix" />
   */
  readonly decreaseLabel?: string
}

/**
 * Renders a native number input with a button for each direction. A
 * button that is held repeats, and dragging the label with a mouse
 * changes the number too. The arrow keys, the limits and the validation
 * come from the browser.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` and
 * `style` go on the element around the input.
 *
 * @param props - Native input attributes, the number and its step.
 *
 * @example
 * const view = <Field label="Guests" name="guests"><NumberField min={1} /></Field>
 */
export function NumberField({
  size = 'medium',
  value,
  defaultValue = null,
  onChange,
  step = 1,
  increaseLabel = 'Increase',
  decreaseLabel = 'Decrease',
  className,
  style,
  ...props
}: NumberFieldProps) {
  const rootReference = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const hasRepeated = useRef(false)
  const [resolvedValue, setValue] = useControlled({ value, defaultValue, onChange })
  const isLocked = props.disabled || props.readOnly
  const isAtStart = isPast(props.min, resolvedValue, (limit, number) => number <= limit)
  const isAtEnd = isPast(props.max, resolvedValue, (limit, number) => number >= limit)

  useFormReset(rootReference, function () {
    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  /**
   * Lets the browser do the step, which knows the limits, and tells
   * React as if it had been typed.
   */
  function move(direction: 1 | -1) {
    const input = rootReference.current?.querySelector('input')

    if (!input || isLocked) {
      return
    }

    if (direction === 1) {
      input.stepUp()
    } else {
      input.stepDown()
    }

    input.dispatchEvent(new Event('input', { bubbles: true }))
  }

  const onMove = useEffectEvent(move)

  useEffect(function () {
    const label = rootReference.current?.querySelector('input')?.labels?.[0]

    if (!label) {
      return undefined
    }

    const target = label
    const listeners = new AbortController()
    const { signal } = listeners
    let origin: number | undefined

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType === 'mouse' && event.button === 0) {
        origin = event.clientX
        target.setPointerCapture(event.pointerId)
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (origin === undefined) {
        return
      }

      const steps = Math.trunc((event.clientX - origin) / dragDistance)

      origin += steps * dragDistance

      for (let index = 0; index < Math.abs(steps); index += 1) {
        onMove(steps > 0 ? 1 : -1)
      }
    }

    function onPointerEnd() {
      origin = undefined
    }

    target.style.cursor = 'ew-resize'
    target.style.userSelect = 'none'
    target.addEventListener('pointerdown', onPointerDown, { signal })
    target.addEventListener('pointermove', onPointerMove, { signal })
    target.addEventListener('lostpointercapture', onPointerEnd, { signal })

    return function () {
      listeners.abort()
      target.style.cursor = ''
      target.style.userSelect = ''
    }
  }, [])

  useEffect(function () {
    return function () {
      clearTimeout(timer.current)
    }
  }, [])

  function hold(direction: 1 | -1) {
    function repeat() {
      hasRepeated.current = true
      onHeld(direction)
      timer.current = setTimeout(repeat, holdPause)
    }

    hasRepeated.current = false
    clearTimeout(timer.current)
    timer.current = setTimeout(repeat, holdDelay)
  }

  function release() {
    clearTimeout(timer.current)
  }

  // Reads the state of the input itself, so an older render does no harm.
  function onHeld(direction: 1 | -1) {
    move(direction)
  }

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    const next = event.currentTarget.valueAsNumber

    setValue(Number.isNaN(next) ? null : next)
  }

  // Keeps the focus where it is, so that a phone does not open its keyboard.
  function onMouseDown(event: MouseEvent) {
    event.preventDefault()
  }

  function renderButton(direction: 1 | -1, label: string, path: string, isAtLimit: boolean) {
    function onClick() {
      // The release of a held button is a click as well.
      if (!hasRepeated.current) {
        move(direction)
      }

      hasRepeated.current = false
    }

    return (
      <Button
        // The arrow keys of the input do the same.
        tabIndex={-1}
        className={styles.button}
        size={size}
        label={label}
        icon={<Icon path={path} />}
        disabled={isLocked || isAtLimit}
        onMouseDown={onMouseDown}
        onPointerDown={() => hold(direction)}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onClick={onClick}
      />
    )
  }

  return (
    <div ref={rootReference} className={joinClassNames(styles.root, className)} style={style}>
      <Input
        inputMode={Number.isInteger(step) ? 'numeric' : 'decimal'}
        {...props}
        className={styles.input}
        size={size}
        type="number"
        step={step}
        value={resolvedValue ?? ''}
        onChange={onInput}
      />
      <div className={styles.buttons}>
        {renderButton(-1, decreaseLabel, 'M4 9h10', isAtStart)}
        {renderButton(1, increaseLabel, 'M4 9h10M9 4v10', isAtEnd)}
      </div>
    </div>
  )
}

/**
 * Says whether a number has reached a limit, when there are both.
 */
function isPast(
  limit: number | string | undefined,
  value: number | null,
  compare: (limit: number, value: number) => boolean
) {
  return limit !== undefined && value !== null && compare(Number(limit), value)
}
