'use client'

import {
  use,
  useDeferredValue,
  useEffect,
  useRef,
  useState,
  useTransition,
  type ChangeEvent,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'
import { FieldContext } from 'design:components/FieldContext'
import { Icon } from 'design:components/Icon'
import { Input } from 'design:components/Input'
import { Listbox } from 'design:components/Listbox'
import { ListboxStatus } from 'design:components/ListboxStatus'
import { Popover } from 'design:components/Popover'
import { Spinner } from 'design:components/Spinner'
import { useControlled } from 'design:hooks/useControlled'
import { useFormReset } from 'design:hooks/useFormReset'
import { useListbox } from 'design:hooks/useListbox'
import { joinClassNames } from 'design:joinClassNames'
import { isSameText, matchesText } from 'design:matchesText'
import styles from './Combobox.module.css'

/**
 * Something to choose in a Combobox.
 *
 * @example
 * const option: ComboboxOption = { value: 'bcn', label: 'Barcelona' }
 */
export interface ComboboxOption {
  /**
   * What the form sends. Unique in the list, and not empty.
   *
   * @example
   * const option: ComboboxOption = { value: 'bcn', label: 'Barcelona' }
   */
  readonly value: string

  /**
   * What is shown, and what the typed text is compared with.
   *
   * @example
   * const option: ComboboxOption = { value: 'bcn', label: 'Barcelona' }
   */
  readonly label: string
}

/**
 * Props for the Combobox component, extending the native input
 * attributes, including `ref`. The component needs the click, the keys
 * and the blur of the input, so it does not accept handlers for them.
 *
 * @example
 * const props: ComboboxProps = { name: 'city', options: [{ value: 'bcn', label: 'Barcelona' }] }
 * const view = <Combobox {...props} />
 */
export interface ComboboxProps extends Omit<
  ComponentProps<'input'>,
  | 'type'
  | 'size'
  | 'role'
  | 'list'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onClick'
  | 'onKeyDown'
  | 'onBlur'
> {
  /**
   * How large it is: 32px high for `small`, such as a filter above a table,
   * 44px for `medium` and 52px for `large`. On a touch screen a small one
   * stays at 44px. Defaults to `medium`.
   *
   * @example
   * const view = <Combobox size="small" aria-label="Country" options={countries} />
   */
  readonly size?: 'small' | 'medium' | 'large'

  /**
   * What there is to choose from. With `searchAction` it is what shows
   * before anything is typed. It also gives `value` its label, so
   * include the option of the first value.
   *
   * @example
   * const view = <Combobox options={[{ value: 'bcn', label: 'Barcelona' }]} />
   */
  readonly options?: readonly ComboboxOption[]

  /**
   * Finds the options for a text, in place of filtering `options`. It
   * runs in a transition with each change of the text, and accepts a
   * Server Function. The old list stays until the new one arrives, and
   * the answer to an earlier text never replaces a later one. A
   * rejection reaches the nearest error boundary.
   *
   * @example
   * const view = <Combobox name="city" searchAction={searchCities} />
   */
  readonly searchAction?: (query: string) => Promise<readonly ComboboxOption[]>

  /**
   * Value of the chosen option, when the caller keeps it. Empty when
   * there is none.
   *
   * @example
   * const view = <Combobox options={cities} value={city} onChange={setCity} />
   */
  readonly value?: string

  /**
   * Value of the option chosen at first, when the component keeps it.
   * Resetting the form goes back to it. Defaults to none.
   *
   * @example
   * const view = <Combobox name="city" options={cities} defaultValue="bcn" />
   */
  readonly defaultValue?: string

  /**
   * Called with the value when an option is chosen, and with an empty
   * text when the input is cleared.
   *
   * @example
   * const view = <Combobox options={cities} onChange={setCity} />
   */
  readonly onChange?: (value: string) => void

  /**
   * Names the list, and announces how many options it has, as in
   * `Results: 3`. Defaults to `Results`.
   *
   * @example
   * const view = <Combobox options={cities} resultsLabel="Resultats" />
   */
  readonly resultsLabel?: string

  /**
   * Shown and announced when nothing matches. Defaults to `No results`.
   *
   * @example
   * const view = <Combobox options={cities} emptyLabel="Cap resultat" />
   */
  readonly emptyLabel?: string
}

/**
 * Renders a text input that suggests options while someone types. A
 * form gets the value of the chosen option under `name`, and never the
 * text. Text that is left in the input chooses the option with the same
 * label, or else goes back to the last choice.
 *
 * Name it with a `Field`, a `<label>` or `aria-label`. `className` goes
 * on the element around the input.
 *
 * @param props - Native input attributes, the options and the value.
 *
 * @example
 * const view = <Combobox name="city" options={cities} />
 */
export function Combobox({
  options = [],
  searchAction,
  value,
  defaultValue = '',
  onChange,
  resultsLabel = 'Results',
  emptyLabel = 'No results',
  className,
  name,
  ...props
}: ComboboxProps) {
  const field = use(FieldContext)
  const resolvedName = name ?? field?.control.name
  const rootReference = useRef<HTMLDivElement>(null)
  const popoverReference = useRef<HTMLDivElement>(null)
  const [resolvedValue, setValue] = useControlled({ value, defaultValue, onChange })

  // The text while it is being edited. Otherwise the label of the choice shows.
  const [text, setText] = useState<string>()
  const [isOpen, setIsOpen] = useState(false)

  // Apart from the text, so the list does not change while it closes.
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  // Reading the promise in a transition is what keeps the old list, and
  // what drops an answer that a later search has replaced.
  const [search, setSearch] = useState<Promise<readonly ComboboxOption[]>>()
  const [isSearching, startSearch] = useTransition()
  const found = search === undefined ? options : use(search)
  const matches =
    searchAction === undefined
      ? options.filter((option) => matchesText(option.label, deferredQuery))
      : found

  // The label of a choice from an earlier search is in no list any more.
  const [chosen, setChosen] = useState<ComboboxOption>()
  const selected =
    chosen?.value === resolvedValue
      ? chosen
      : options.find((option) => option.value === resolvedValue)

  const isBusy = isSearching || deferredQuery !== query
  const isShown = isOpen && (query !== '' || matches.length > 0)
  const listbox = useListbox({ count: matches.length, isBusy })

  useEffect(
    function () {
      const popover = popoverReference.current
      const source = rootReference.current?.querySelector('input')

      if (!isShown || !popover || !source) {
        return undefined
      }

      popover.showPopover({ source })
      popover.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' })

      return function () {
        popover.hidePopover()
      }
    },
    [isShown]
  )

  useFormReset(rootReference, function () {
    setText(undefined)

    if (value === undefined) {
      setValue(defaultValue)
    }
  })

  function changeQuery(next: string) {
    setQuery(next)
    setIsOpen(true)

    if (searchAction === undefined || next.trim() === '') {
      setSearch(undefined)

      return
    }

    startSearch(function () {
      setSearch(searchAction(next))
    })
  }

  function open() {
    if (props.readOnly) {
      return
    }

    if (text !== undefined) {
      setIsOpen(true)

      return
    }

    changeQuery('')
    listbox.setActiveIndex(
      Math.max(
        options.findIndex((option) => option.value === resolvedValue),
        0
      )
    )
  }

  function choose(option: ComboboxOption) {
    setChosen(option)
    setText(undefined)
    setIsOpen(false)

    if (option.value !== resolvedValue) {
      setValue(option.value)
    }
  }

  function clear() {
    setText('')
    setValue('')
  }

  /**
   * Makes the text agree with the value, so that a form never sends a
   * choice that is not the one on screen.
   */
  function settle() {
    const match = text && found.find((option) => isSameText(option.label, text))

    if (match) {
      choose(match)

      return
    }

    setText(undefined)
    setIsOpen(false)
  }

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    const next = event.currentTarget.value

    if (next === '') {
      clear()
    } else {
      setText(next)
    }

    changeQuery(next)
    listbox.reset()
  }

  function onClick(event: MouseEvent<HTMLInputElement>) {
    if (isShown) {
      return
    }

    // The label of the last choice is in the way of a new search.
    if (text === undefined) {
      event.currentTarget.select()
    }

    open()
  }

  function onBlur(event: FocusEvent<HTMLInputElement>) {
    // Still active means that the whole window lost focus, and will get it back.
    if (document.activeElement !== event.currentTarget) {
      settle()
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) {
      return
    }

    if (event.key === 'Escape' && (isShown || event.currentTarget.value !== '')) {
      // Keeps a dialog around the input open.
      event.preventDefault()

      if (isShown) {
        setIsOpen(false)
      } else if (!props.readOnly) {
        clear()
      }

      return
    }

    if (isShown) {
      listbox.onKeyDown(event)

      return
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      open()
    }

    // The form is sent after this, with the value that the text settles on.
    if (event.key === 'Enter') {
      settle()
    }
  }

  const items = matches.map((option) => ({
    label: option.label,
    isSelected: option.value === resolvedValue,
    onChoose: () => choose(option),
  }))

  return (
    <div ref={rootReference} className={joinClassNames(styles.root, className)}>
      <Input
        autoComplete="off"
        {...props}
        className={styles.input}
        // Only the hidden input below has a name, also inside a Field.
        name={undefined}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isShown}
        aria-controls={listbox.id}
        aria-activedescendant={isShown ? listbox.activeId : undefined}
        value={text ?? selected?.label ?? ''}
        onChange={onInput}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
      />
      {isSearching ? (
        <span className={styles.spinner}>
          <Spinner />
        </span>
      ) : (
        <span className={styles.arrow}>
          <Icon path="M5 7.25l4 4 4-4" />
        </span>
      )}
      {resolvedName !== undefined && (
        <input
          type="hidden"
          name={resolvedName}
          value={resolvedValue}
          form={props.form}
          disabled={props.disabled}
        />
      )}
      {/* Manual, because pressing the input would dismiss an automatic one. Blur closes it. */}
      <Popover ref={popoverReference} popover="manual" className={styles.popover}>
        <Listbox
          listbox={listbox}
          label={resultsLabel}
          groups={[{ items }]}
          isBusy={isBusy}
          emptyLabel={emptyLabel}
        />
      </Popover>
      <ListboxStatus
        count={isShown && !isBusy ? matches.length : undefined}
        resultsLabel={resultsLabel}
        emptyLabel={emptyLabel}
      />
    </div>
  )
}
