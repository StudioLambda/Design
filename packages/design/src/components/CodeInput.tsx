'use client'

import { use, useEffect, useLayoutEffect, useRef, type ComponentProps } from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { useFormReset } from 'design:hooks/useFormReset'
import { joinClassNames } from 'design:joinClassNames'
import styles from './CodeInput.module.css'

/**
 * What a code never has, for each value of `characters`. People paste
 * codes with a space or a dash in the middle.
 */
const forbidden = {
  digits: /[^0-9]/g,
  any: /[^\p{L}\p{N}]/gu,
}

/**
 * Props for the CodeInput component, extending the native input
 * attributes, including `ref`. `className` and `style` go on the element
 * around the input.
 *
 * @example
 * const props: CodeInputProps = { length: 8, name: 'code' }
 * const view = <CodeInput {...props} />
 */
export interface CodeInputProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'maxLength' | 'minLength'
> {
  /**
   * How many characters the code has, and so how many boxes there are. They
   * share the width of the parent. Defaults to `6`.
   *
   * @example
   * const view = <CodeInput length={4} aria-label="Door code" />
   */
  readonly length?: number

  /**
   * What the code is made of: `digits`, or `any` letter and digit. The rest is
   * left out as it is typed or pasted, such as the space in `123 456`.
   * Defaults to `digits`, which shows the keyboard of numbers on a phone.
   *
   * @example
   * const view = <CodeInput characters="any" aria-label="Invite code" />
   */
  readonly characters?: 'digits' | 'any'
}

/**
 * Moves the mark to the box that the next character goes in. The last one
 * keeps it once the code is complete.
 */
function markBox(root: HTMLElement, input: HTMLInputElement) {
  const position = Math.min(input.selectionStart ?? input.value.length, input.maxLength - 1)

  root.style.setProperty('--_position', String(position))
}

/**
 * Puts text in place of what is selected, as typing does. React hears of it
 * through the event.
 */
function insert(input: HTMLInputElement, text: string, start: number, end: number) {
  input.setRangeText(text, start, end, 'end')
  input.dispatchEvent(new InputEvent('input', { bubbles: true }))
}

/**
 * Renders a box for each character of a short code, such as the one of an
 * authenticator app. Below the boxes it is one native input, whose letters are spaced
 * out to land in them. So typing is never too fast for it, and deleting, pasting,
 * undo, autofill and screen readers work as in any other input.
 *
 * Inside a Field it takes its `id`, `name`, `required`, description and invalid
 * state from there. Outside one, name it with `aria-label`. A form with an
 * incomplete code is not sent. The browser fills in a code that arrives in a
 * message.
 *
 * @param props - Native input attributes, the length and the characters.
 *
 * @example
 * const view = (
 *   <Field label="Code" name="code" required>
 *     <CodeInput length={6} />
 *   </Field>
 * )
 */
export function CodeInput({
  length = 6,
  characters = 'digits',
  className,
  style,
  ...props
}: CodeInputProps) {
  const field = use(FieldContext)
  const rootReference = useRef<HTMLSpanElement>(null)
  const initialValue = String(props.value ?? props.defaultValue ?? '')

  function update() {
    const root = rootReference.current
    const input = root?.querySelector('input')

    if (root && input) {
      markBox(root, input)
    }
  }

  // A new value from the caller moves the mark too.
  useLayoutEffect(update)

  // The browser puts the first value back after this event.
  useFormReset(rootReference, () => requestAnimationFrame(update))

  useEffect(
    function () {
      const root = rootReference.current!
      const input = root.querySelector('input')!
      const listeners = new AbortController()
      const { signal } = listeners

      function clean(text: string) {
        return text.replace(forbidden[characters], '')
      }

      function onBeforeInput(event: InputEvent) {
        const { selectionStart: start, selectionEnd: end, value } = input

        if (event.inputType !== 'insertText' || start === null) {
          return
        }

        if (clean(event.data ?? '') === '') {
          event.preventDefault()

          return
        }

        // In a complete code there is no room, so a character replaces the one it is typed on.
        if (start === end && start < length && value.length >= length) {
          input.setSelectionRange(start, start + 1)
        }
      }

      function onPaste(event: ClipboardEvent) {
        const text = clean(event.clipboardData?.getData('text') ?? '')

        event.preventDefault()

        if (text === '' || input.disabled || input.readOnly) {
          return
        }

        // A whole code takes the place of what is there, wherever it is pasted.
        if (text.length >= length) {
          insert(input, text.slice(0, length), 0, input.value.length)

          return
        }

        const start = input.selectionStart ?? 0
        const end = input.selectionEnd ?? start
        const room = length - input.value.length + end - start

        insert(input, text.slice(0, room), start, end)
      }

      // Not every keyboard of a phone can be stopped before it types, and neither can autofill.
      function onInput() {
        const cleaned = clean(input.value)

        if (cleaned !== input.value) {
          input.setRangeText(cleaned, 0, input.value.length, 'end')
        }

        markBox(root, input)
      }

      input.addEventListener('beforeinput', onBeforeInput, { signal })
      input.addEventListener('paste', onPaste, { signal })
      input.addEventListener('input', onInput, { signal })
      // The caret has no event of its own.
      document.addEventListener('selectionchange', () => markBox(root, input), { signal })

      return function () {
        listeners.abort()
      }
    },
    [characters, length]
  )

  const variables = {
    '--_length': length,
    '--_position': Math.min(initialValue.length, length - 1),
  }

  return (
    <span
      ref={rootReference}
      className={joinClassNames(styles.root, className)}
      style={{ ...variables, ...style }}>
      <span className={styles.boxes}>
        {Array.from({ length }, (_, index) => (
          <span key={index} className={styles.box} aria-hidden="true" />
        ))}
        <span className={styles.mark} aria-hidden="true" />
        <span className={styles.line}>
          <input
            autoComplete="one-time-code"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            inputMode={characters === 'digits' ? 'numeric' : 'text'}
            pattern={`${characters === 'digits' ? '[0-9]' : '.'}{${length}}`}
            {...field?.control}
            {...props}
            type="text"
            maxLength={length}
            className={styles.input}
          />
        </span>
      </span>
    </span>
  )
}
