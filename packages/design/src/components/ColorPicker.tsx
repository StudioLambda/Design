'use client'

import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { hexToHsv, hsvToHex, parseHex, type Hsv } from 'design:color'
import { Input } from 'design:components/Input'
import { Popover } from 'design:components/Popover'
import { RangeInput } from 'design:components/RangeInput'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import styles from './ColorPicker.module.css'

/**
 * Props for the ColorPicker component, extending the native input
 * attributes, including `ref`.
 *
 * @example
 * const props: ColorPickerProps = { name: 'accent', defaultValue: '#2f6fed' }
 * const view = <ColorPicker {...props} />
 */
export interface ColorPickerProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'onBlur' | 'onKeyDown'
> {
  /**
   * How large it is: 32px high for `small`, such as a filter above a table,
   * 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <ColorPicker size="small" aria-label="Accent" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The color as `#rrggbb` in lower case, when the caller keeps it.
   *
   * @example
   * const view = <ColorPicker value={accent} onChange={setAccent} />
   */
  readonly value?: string

  /**
   * The first color as `#rrggbb`, when the component keeps it. Resetting
   * the form goes back to it. Defaults to black, as the native input does.
   *
   * @example
   * const view = <ColorPicker name="accent" defaultValue="#2f6fed" />
   */
  readonly defaultValue?: string

  /**
   * Called with the color as `#rrggbb` while it changes, and not with an
   * event. Text that is not a color yet does not count.
   *
   * @example
   * const view = <ColorPicker value={accent} onChange={setAccent} />
   */
  readonly onChange?: (value: string) => void

  /**
   * Colors to pick with one press, as `#rrggbb`. Defaults to none.
   *
   * @example
   * const view = <ColorPicker swatches={['#2f6fed', '#e5484d']} />
   */
  readonly swatches?: readonly string[]

  /**
   * Accessible name of the button and of the panel it opens. Defaults to
   * `Pick a color`.
   *
   * @example
   * const view = <ColorPicker openLabel="Tria un color" />
   */
  readonly openLabel?: string

  /**
   * Accessible name of the area for saturation and brightness. Defaults
   * to `Saturation and brightness`.
   *
   * @example
   * const view = <ColorPicker areaLabel="Saturació i brillantor" />
   */
  readonly areaLabel?: string

  /**
   * Accessible name of the slider for the hue. Defaults to `Hue`.
   *
   * @example
   * const view = <ColorPicker hueLabel="To" />
   */
  readonly hueLabel?: string
}

/**
 * Renders an input for a color in hexadecimal, with a button that opens
 * a panel to pick one: an area for saturation and brightness, a slider
 * for the hue, and swatches. A form gets `#rrggbb` under `name`.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` and
 * `style` go on the element around the input.
 *
 * @param props - Native input attributes, the color and the swatches.
 *
 * @example
 * const view = <Field label="Accent" name="accent"><ColorPicker defaultValue="#2f6fed" /></Field>
 */
export function ColorPicker({
  value,
  defaultValue = '#000000',
  onChange,
  swatches = [],
  openLabel = 'Pick a color',
  areaLabel = 'Saturation and brightness',
  hueLabel = 'Hue',
  className,
  style,
  ...props
}: ColorPickerProps) {
  const popoverId = useId()
  const rootReference = useRef<HTMLDivElement>(null)
  const [resolvedValue, setValue] = useControlled({ value, defaultValue, onChange })

  // The text while it is being edited. Otherwise the color shows.
  const [text, setText] = useState<string>()

  // A grey has no hue and black no saturation, so the last ones are kept
  // apart, or the thumbs would jump.
  const [picked, setPicked] = useState(() => hexToHsv(resolvedValue))
  const color = hsvToHex(picked) === resolvedValue ? picked : hexToHsv(resolvedValue)
  const isLocked = props.disabled || props.readOnly

  useFormReset(rootReference, function () {
    setText(undefined)

    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  function pick(change: Partial<Hsv>) {
    const next = { ...color, ...change }

    setPicked(next)
    setText(undefined)
    setValue(hsvToHex(next))
  }

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    const next = parseHex(event.currentTarget.value)

    setText(event.currentTarget.value)

    if (next !== undefined) {
      setValue(next)
    }
  }

  // The text that is not a color goes back to the last one that was.
  function settle() {
    setText(undefined)
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      settle()
    }
  }

  function onAreaPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.type === 'pointerdown') {
      event.currentTarget.setPointerCapture(event.pointerId)
    } else if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()

    pick({
      saturation: clampPart((event.clientX - left) / width),
      brightness: clampPart(1 - (event.clientY - top) / height),
    })
  }

  function onAreaKeyDown(event: KeyboardEvent) {
    const amount = event.shiftKey ? 0.1 : 0.01

    const change = {
      ArrowLeft: { saturation: clampPart(color.saturation - amount) },
      ArrowRight: { saturation: clampPart(color.saturation + amount) },
      ArrowUp: { brightness: clampPart(color.brightness + amount) },
      ArrowDown: { brightness: clampPart(color.brightness - amount) },
    }[event.key]

    if (change !== undefined) {
      event.preventDefault()
      pick(change)
    }
  }

  const colors = {
    '--_color': resolvedValue,
    '--_hue': hsvToHex({ hue: color.hue, saturation: 1, brightness: 1 }),
    '--_saturation': color.saturation,
    '--_brightness': color.brightness,
  } as CSSProperties

  return (
    <div
      ref={rootReference}
      className={joinClassNames(styles.root, className)}
      style={{ ...style, ...colors }}>
      <Input
        autoComplete="off"
        spellCheck={false}
        {...props}
        className={styles.input}
        type="text"
        value={text ?? resolvedValue}
        onChange={onInput}
        onBlur={settle}
        onKeyDown={onKeyDown}
      />
      <button
        type="button"
        className={styles.opener}
        aria-label={openLabel}
        aria-haspopup="dialog"
        popoverTarget={popoverId}
        disabled={isLocked}
      />
      <Popover id={popoverId} className={styles.popover} role="dialog" aria-label={openLabel}>
        <div className={styles.area} onPointerDown={onAreaPointer} onPointerMove={onAreaPointer}>
          <div
            className={styles.thumb}
            role="slider"
            tabIndex={0}
            aria-label={areaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(color.saturation * 100)}
            aria-valuetext={`${Math.round(color.saturation * 100)}%, ${Math.round(color.brightness * 100)}%`}
            onKeyDown={onAreaKeyDown}
          />
        </div>
        <RangeInput
          className={styles.hue}
          aria-label={hueLabel}
          min={0}
          max={359}
          value={Math.min(Math.round(color.hue), 359)}
          onChange={(hue) => pick({ hue })}
        />
        {swatches.length > 0 && (
          <div className={styles.swatches}>
            {swatches.map((swatch) => (
              <button
                key={swatch}
                type="button"
                className={styles.swatch}
                style={{ '--_color': swatch } as CSSProperties}
                aria-label={swatch}
                aria-pressed={swatch.toLowerCase() === resolvedValue.toLowerCase()}
                onClick={() => pick(hexToHsv(swatch))}
              />
            ))}
          </div>
        )}
      </Popover>
    </div>
  )
}

/**
 * Keeps a part of a color between 0 and 1.
 */
function clampPart(part: number) {
  return Math.max(0, Math.min(part, 1))
}
