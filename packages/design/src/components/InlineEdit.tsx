'use client'

import {
  useOptimistic,
  useRef,
  useState,
  useTransition,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
} from 'react'
import { flushSync } from 'react-dom'
import { Icon } from 'design:components/Icon'
import { Spinner } from 'design:components/Spinner'
import { joinClassNames } from 'design:joinClassNames'
import styles from './InlineEdit.module.css'

/**
 * Props for the InlineEdit component, extending the native attributes of
 * the input that takes the place of the text, including `ref`.
 *
 * @example
 * const props: InlineEditProps = { label: 'Project name', value: name, action: rename }
 * const view = <InlineEdit {...props} />
 */
export interface InlineEditProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'name' | 'value' | 'defaultValue' | 'onChange' | 'onBlur' | 'onKeyDown'
> {
  /**
   * What the text is, for screen readers. It is not shown.
   *
   * @example
   * const view = <InlineEdit label="Project name" value={name} action={rename} />
   */
  readonly label: string

  /**
   * The saved text.
   *
   * @example
   * const view = <InlineEdit label="Project name" value={name} action={rename} />
   */
  readonly value: string

  /**
   * Saves the new text, and accepts a Server Function. The new text shows
   * at once, and goes back to `value` if the action settles without a new
   * one. A rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <InlineEdit label="Project name" value={name} action={rename} />
   */
  readonly action: (value: string) => Promise<void>
}

/**
 * Renders a text that becomes an input when it is pressed. Enter and
 * leaving the input save it, and Escape does not. While it saves it
 * cannot be edited again. With `required`, an empty text is not saved.
 *
 * It takes the font of what is around it, so it also works in a Heading.
 * `className` and `style` go on the element around both.
 *
 * @param props - Native input attributes, the text, its label and the action.
 *
 * @example
 * const view = (
 *   <Heading level={1}>
 *     <InlineEdit label="Project name" value={name} action={rename} required />
 *   </Heading>
 * )
 */
export function InlineEdit({
  label,
  value,
  action,
  placeholder,
  className,
  style,
  ...props
}: InlineEditProps) {
  const rootReference = useRef<HTMLSpanElement>(null)
  const [draft, setDraft] = useState<string>()
  const [shownValue, setShownValue] = useOptimistic(value)
  const [isPending, startTransition] = useTransition()
  const isEmpty = shownValue === ''

  function edit() {
    if (isPending) {
      return
    }

    // On the page before it takes focus, or a phone does not open its keyboard.
    flushSync(function () {
      setDraft(shownValue)
    })

    rootReference.current?.querySelector('input')?.select()
  }

  function leave() {
    flushSync(function () {
      setDraft(undefined)
    })

    rootReference.current?.querySelector('button')?.focus()
  }

  function save() {
    const next = draft?.trim()

    if (next === undefined || next === value || (next === '' && props.required)) {
      return
    }

    startTransition(async function () {
      setShownValue(next)
      await action(next)
    })
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing) {
      return
    }

    if (event.key === 'Enter') {
      // It is not part of a form around it.
      event.preventDefault()
      save()
      leave()
    } else if (event.key === 'Escape') {
      // Keeps a dialog around the text open.
      event.preventDefault()
      leave()
    }
  }

  function onBlur(event: FocusEvent) {
    // Still active means that the whole window lost focus, and will get it back.
    if (document.activeElement !== event.currentTarget) {
      save()
      setDraft(undefined)
    }
  }

  return (
    <span ref={rootReference} className={joinClassNames(styles.root, className)} style={style}>
      {draft === undefined ? (
        <button
          type="button"
          className={styles.text}
          aria-label={isEmpty ? label : `${label}: ${shownValue}`}
          aria-busy={isPending}
          aria-disabled={isPending || undefined}
          data-empty={isEmpty || undefined}
          disabled={props.disabled}
          onClick={edit}>
          <span className={styles.value}>{isEmpty ? (placeholder ?? label) : shownValue}</span>
          {/* The spinner takes the place of the pencil, so nothing moves. */}
          <span className={styles.icon}>
            {isPending ? (
              <Spinner />
            ) : (
              <Icon path="m11.5 4 2.5 2.5M3.5 14.5l.7-3.2 7.6-7.6a1.4 1.4 0 0 1 2 0l.5.5a1.4 1.4 0 0 1 0 2l-7.6 7.6-3.2.7Z" />
            )}
          </span>
        </button>
      ) : (
        <input
          autoComplete="off"
          enterKeyHint="done"
          {...props}
          className={styles.input}
          type="text"
          aria-label={label}
          placeholder={placeholder}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
        />
      )}
    </span>
  )
}
