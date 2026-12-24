'use client'

import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import {
  use,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { Icon } from 'design:components/Icon'
import { Listbox } from 'design:components/Listbox'
import { ListboxStatus } from 'design:components/ListboxStatus'
import { Popover } from 'design:components/Popover'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { useListbox } from 'design:hooks/useListbox'
import { joinClassNames } from 'design:joinClassNames'
import { isSameText, matchesText } from 'design:matchesText'
import { glide } from 'design:springs'
import comboboxStyles from './Combobox.module.css'
import controlStyles from './Control.module.css'
import styles from './TagInput.module.css'

/**
 * Props for the TagInput component, extending the native input
 * attributes, including `ref`. The component needs the keys, the paste
 * and the blur of the input, so it does not accept handlers for them.
 *
 * @example
 * const props: TagInputProps = { name: 'topics', defaultValue: ['design'] }
 * const view = <TagInput {...props} />
 */
export interface TagInputProps extends Omit<
  ComponentProps<'input'>,
  | 'type'
  | 'size'
  | 'role'
  | 'list'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onKeyDown'
  | 'onPaste'
  | 'onBlur'
> {
  /**
   * How large it is with one line of tags: 32px high
   * for `small`, 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <TagInput size="small" aria-label="Labels" />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * The tags, when the caller keeps them.
   *
   * @example
   * const view = <TagInput value={topics} onChange={setTopics} />
   */
  readonly value?: readonly string[]

  /**
   * The tags at first, when the component keeps them. Resetting the form
   * goes back to them. Defaults to none.
   *
   * @example
   * const view = <TagInput name="topics" defaultValue={['design']} />
   */
  readonly defaultValue?: readonly string[]

  /**
   * Called with all the tags when one is added or removed.
   *
   * @example
   * const view = <TagInput value={topics} onChange={setTopics} />
   */
  readonly onChange?: (value: readonly string[]) => void

  /**
   * Tags to offer while someone types. Others can be typed too. Defaults
   * to none.
   *
   * @example
   * const view = <TagInput suggestions={['design', 'code', 'type']} />
   */
  readonly suggestions?: readonly string[]

  /**
   * Accessible name of the button that removes a tag, read before the
   * tag. Defaults to `Remove`.
   *
   * @example
   * const view = <TagInput removeLabel="Treu" />
   */
  readonly removeLabel?: string

  /**
   * Names the list of suggestions, and announces how many there are, as
   * in `Suggestions: 3`. Defaults to `Suggestions`.
   *
   * @example
   * const view = <TagInput suggestions={topics} suggestionsLabel="Suggeriments" />
   */
  readonly suggestionsLabel?: string
}

/**
 * Renders an input that turns what is typed into tags. Enter, a comma
 * and leaving the input add the text, and so does each part of a pasted
 * list. Backspace in an empty input removes the last tag. The same tag
 * is never there twice.
 *
 * A form gets every tag under `name`, to read with `formData.getAll`.
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` and
 * `style` go on the element around the input.
 *
 * @param props - Native input attributes, the tags and the suggestions.
 *
 * @example
 * const view = <Field label="Topics" name="topics"><TagInput defaultValue={['design']} /></Field>
 */
export function TagInput({
  size = 'medium',
  value,
  defaultValue = [],
  onChange,
  suggestions = [],
  removeLabel = 'Remove',
  suggestionsLabel = 'Suggestions',
  className,
  style,
  name,
  required,
  placeholder,
  ...props
}: TagInputProps) {
  const field = use(FieldContext)
  const resolvedName = name ?? field?.control.name
  const rootReference = useRef<HTMLDivElement>(null)
  const popoverReference = useRef<HTMLDivElement>(null)
  const [tags, setTags] = useControlled({ value, defaultValue, onChange })
  const [text, setText] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const isLocked = props.disabled || props.readOnly

  const typed = text.trim()
  const matches = suggestions.filter(
    (suggestion) => matchesText(suggestion, typed) && !hasTag(tags, suggestion)
  )

  // The text itself goes first, so Enter adds what was typed.
  const choices = typed === '' || hasTag(matches, typed) ? matches : [typed, ...matches]
  const isShown = isOpen && matches.length > 0 && !isLocked
  const listbox = useListbox({ count: choices.length, isBusy: false })

  useEffect(
    function () {
      const popover = popoverReference.current
      const source = rootReference.current

      if (!isShown || !popover || !source) {
        return undefined
      }

      popover.showPopover({ source })

      return function () {
        popover.hidePopover()
      }
    },
    [isShown]
  )

  useFormReset(rootReference, function () {
    setText('')

    if (value === undefined) {
      setTags(defaultValue)
    }
  })

  function add(texts: readonly string[]) {
    const next = texts.reduce<readonly string[]>(function (all, candidate) {
      const tag = candidate.trim()

      return tag === '' || hasTag(all, tag) ? all : [...all, tag]
    }, tags)

    setText('')
    setIsOpen(false)
    listbox.reset()

    if (next !== tags) {
      setTags(next)
    }
  }

  function remove(tag: string) {
    setTags(tags.filter((other) => other !== tag))
    rootReference.current?.querySelector('input')?.focus()
  }

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    const next = event.currentTarget.value

    // Phones often send no key for a comma, so it is read from the text.
    if (next.includes(',')) {
      add(next.split(','))

      return
    }

    setText(next)
    setIsOpen(true)
    listbox.reset()
  }

  function onPaste(event: ClipboardEvent) {
    const parts = event.clipboardData.getData('text').split(/[,\n\t]/)

    if (parts.length > 1 && !isLocked) {
      event.preventDefault()
      add([text, ...parts])
    }
  }

  function onBlur(event: FocusEvent<HTMLInputElement>) {
    // Still active means that the whole window lost focus, and will get it back.
    if (document.activeElement !== event.currentTarget) {
      add([text])
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || isLocked) {
      return
    }

    if (event.key === 'Escape' && isShown) {
      // Keeps a dialog around the input open.
      event.preventDefault()
      setIsOpen(false)

      return
    }

    if (event.key === 'Backspace' && text === '') {
      const last = tags.at(-1)

      if (last !== undefined) {
        remove(last)
      }

      return
    }

    // Without a text, Enter sends the form.
    const isChoosing = event.key !== 'Enter' || typed !== '' || listbox.activeIndex > 0

    if (isShown && isChoosing) {
      listbox.onKeyDown(event)
    } else if (event.key === 'Enter' && typed !== '') {
      event.preventDefault()
      add([text])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIsOpen(true)
    }
  }

  // A press between the tags is for the input.
  function onMouseDown(event: MouseEvent<HTMLDivElement>) {
    const isBackground =
      event.target instanceof Element && !event.target.closest('button, input, [popover]')

    if (isBackground) {
      event.preventDefault()
      event.currentTarget.querySelector('input')?.focus()
    }
  }

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <div
        ref={rootReference}
        data-size={size}
        className={joinClassNames(controlStyles.root, controlStyles.box, styles.root, className)}
        style={style}
        onMouseDown={onMouseDown}>
        <ul className={styles.tags}>
          <AnimatePresence mode="popLayout" initial={false}>
            {tags.map((tag) => (
              <motion.li
                key={tag}
                layout="position"
                className={styles.tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}>
                <span className={styles.label}>{tag}</span>
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`${removeLabel} ${tag}`}
                  disabled={isLocked}
                  onClick={() => remove(tag)}>
                  <Icon path="m5.5 5.5 7 7m0-7-7 7" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <input
          {...field?.control}
          autoComplete="off"
          enterKeyHint="done"
          {...props}
          className={styles.input}
          // Only the hidden inputs below have a name, also inside a Field.
          name={undefined}
          type="text"
          required={(required ?? field?.control.required) && tags.length === 0}
          placeholder={tags.length === 0 ? placeholder : undefined}
          role={suggestions.length > 0 ? 'combobox' : undefined}
          aria-autocomplete={suggestions.length > 0 ? 'list' : undefined}
          aria-expanded={suggestions.length > 0 ? isShown : undefined}
          aria-controls={suggestions.length > 0 ? listbox.id : undefined}
          aria-activedescendant={isShown ? listbox.activeId : undefined}
          value={text}
          onChange={onInput}
          onPaste={onPaste}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
        />
        {resolvedName !== undefined &&
          tags.map((tag) => (
            <input
              key={tag}
              type="hidden"
              name={resolvedName}
              value={tag}
              form={props.form}
              disabled={props.disabled}
            />
          ))}
        {suggestions.length > 0 && (
          <>
            {/* Manual, because pressing the input would dismiss an automatic one. Blur closes it. */}
            <Popover ref={popoverReference} popover="manual" className={comboboxStyles.popover}>
              <Listbox
                listbox={listbox}
                label={suggestionsLabel}
                groups={[
                  { items: choices.map((label) => ({ label, onChoose: () => add([label]) })) },
                ]}
                isBusy={false}
                emptyLabel=""
              />
            </Popover>
            <ListboxStatus
              count={isShown ? matches.length : undefined}
              resultsLabel={suggestionsLabel}
              emptyLabel=""
            />
          </>
        )}
      </div>
    </MotionConfig>
  )
}

/**
 * Says whether a tag is there already, give or take case and accents.
 */
function hasTag(tags: readonly string[], tag: string) {
  return tags.some((other) => isSameText(other, tag))
}
