'use client'

import {
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useOptimistic,
  useRef,
  useState,
  useTransition,
  type ChangeEvent,
  type SyntheticEvent,
} from 'react'
import { Dialog, type DialogProps } from 'design:components/Dialog'
import { Input } from 'design:components/Input'
import { Listbox } from 'design:components/Listbox'
import { ListboxStatus } from 'design:components/ListboxStatus'
import { useListbox } from 'design:hooks/useListbox'
import { joinClassNames } from 'design:joinClassNames'
import { matchesText } from 'design:matchesText'
import styles from './CommandPalette.module.css'

/**
 * Something to do or somewhere to go. It has either an `href` or an
 * `action`.
 *
 * @example
 * const command: Command = { label: 'Settings', href: '/settings/' }
 */
export type Command = {
  /**
   * Names the command. The search looks in it.
   */
  readonly label: string

  /**
   * Other words that find it, such as `modal` for a dialog. They are not
   * shown.
   */
  readonly keywords?: string

  /**
   * Its own shortcut, to show at the end. The palette does not listen
   * for it.
   */
  readonly hint?: string
} & (
  | {
      /**
       * Where the command goes. It is a real link, so a router can handle
       * it and it opens in a new tab as usual.
       */
      readonly href: string
      readonly action?: undefined
    }
  | {
      /**
       * Runs in a transition after the palette closes. The command cannot
       * be chosen again until the promise settles. Accepts a Server
       * Function. A rejection reaches the nearest error boundary.
       */
      readonly action: () => Promise<void>
      readonly href?: undefined
    }
)

/**
 * Commands that belong together.
 *
 * @example
 * const group: CommandGroup = { title: 'Go to', commands: [{ label: 'Settings', href: '/settings/' }] }
 */
export interface CommandGroup {
  /**
   * Names the group. Unique in the palette.
   *
   * @example
   * const group: CommandGroup = { title: 'Go to', commands: [] }
   */
  readonly title: string

  /**
   * The commands, in display order.
   *
   * @example
   * const group: CommandGroup = { title: 'Go to', commands: [{ label: 'Home', href: '/' }] }
   */
  readonly commands: readonly Command[]
}

/**
 * Props for the CommandPalette component, extending those of Dialog,
 * including `ref`. The groups take the place of `children`.
 *
 * @example
 * const props: CommandPaletteProps = { id: 'commands', title: 'Commands', groups: [] }
 * const view = <CommandPalette {...props} />
 */
export interface CommandPaletteProps extends Omit<
  DialogProps,
  'children' | 'actions' | 'side' | 'size'
> {
  /**
   * What there is to search, in groups.
   *
   * @example
   * const groups = [{ title: 'Go to', commands: [{ label: 'Home', href: '/' }] }]
   * const view = <CommandPalette id="commands" title="Commands" groups={groups} />
   */
  readonly groups: readonly CommandGroup[]

  /**
   * The letter that opens and closes the palette together with Command
   * on Apple devices, and Control on others. It does nothing when
   * something else handled the key, or while another dialog is open.
   * Defaults to no shortcut.
   *
   * @example
   * const view = <CommandPalette shortcut="k" id="commands" title="Commands" groups={groups} />
   */
  readonly shortcut?: string

  /**
   * Names the search field, inside it and for screen readers. Defaults
   * to `Search commands`.
   *
   * @example
   * const view = <CommandPalette title="Ordres" searchLabel="Cerca ordres" groups={groups} />
   */
  readonly searchLabel?: string

  /**
   * Names the list, and announces how many commands it has, as in
   * `Results: 3`. Defaults to `Results`.
   *
   * @example
   * const view = <CommandPalette title="Ordres" resultsLabel="Resultats" groups={groups} />
   */
  readonly resultsLabel?: string

  /**
   * Shown and announced when nothing matches. Defaults to `No results`.
   *
   * @example
   * const view = <CommandPalette title="Ordres" emptyLabel="Cap resultat" groups={groups} />
   */
  readonly emptyLabel?: string
}

/**
 * The commands that run when nothing was chosen.
 */
const noCommands: readonly string[] = []

/**
 * Identifies a command, whose label is unique only in its group.
 */
function getCommandKey(group: CommandGroup, command: Command) {
  return JSON.stringify([group.title, command.label])
}

/**
 * Marks the field that gets focus when the dialog opens. React focuses
 * an element with `autoFocus` once, when it is mounted, and leaves out
 * the attribute that the browser needs.
 */
function setAutoFocus(input: HTMLInputElement | null) {
  input?.setAttribute('autofocus', '')
}

/**
 * Renders a Dialog that searches commands. The arrows move through
 * them while focus stays in the field, and Enter runs the active one.
 * It closes as soon as a command is chosen, and it opens clean the
 * next time.
 *
 * Open it with a Button whose `command` is `show-modal`, and also with
 * the `shortcut`.
 *
 * @param props - Dialog props, the commands and the shortcut.
 *
 * @example
 * const view = (
 *   <>
 *     <Button command="show-modal" commandFor="commands">Commands</Button>
 *     <CommandPalette id="commands" title="Commands" shortcut="k" groups={groups} />
 *   </>
 * )
 */
export function CommandPalette({
  groups,
  shortcut,
  searchLabel = 'Search commands',
  resultsLabel = 'Results',
  emptyLabel = 'No results',
  className,
  onClose,
  ...props
}: CommandPaletteProps) {
  const contentReference = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [, startTransition] = useTransition()
  // Each one leaves by itself when its transition ends.
  const [runningKeys, addRunningKey] = useOptimistic(
    noCommands,
    (keys: readonly string[], key: string) => [...keys, key]
  )

  function getDialog() {
    return contentReference.current?.closest('dialog')
  }

  function choose(command: Command, key: string) {
    if (runningKeys.includes(key)) {
      return
    }

    getDialog()?.close()

    const { action } = command

    if (action === undefined) {
      return
    }

    startTransition(async function () {
      addRunningKey(key)
      await action()
    })
  }

  const matches = groups
    .map((group) => ({
      title: group.title,
      items: group.commands
        .filter((command) =>
          matchesText(`${command.label} ${command.keywords ?? ''}`, deferredQuery)
        )
        .map(function (command) {
          const key = getCommandKey(group, command)

          return {
            label: command.label,
            hint: command.hint,
            href: command.href,
            isRunning: runningKeys.includes(key),
            onChoose: () => choose(command, key),
          }
        }),
    }))
    .filter((group) => group.items.length > 0)

  const count = matches.reduce((total, group) => total + group.items.length, 0)
  const isBusy = deferredQuery !== query
  const listbox = useListbox({ count, isBusy })

  const onShortcut = useEffectEvent(function (event: KeyboardEvent) {
    const isApple = /mac|iphone|ipad/i.test(navigator.platform)
    const hasModifier = isApple ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey

    if (
      event.key.toLowerCase() !== shortcut?.toLowerCase() ||
      !hasModifier ||
      event.altKey ||
      event.shiftKey ||
      event.repeat ||
      event.defaultPrevented
    ) {
      return
    }

    const dialog = getDialog()

    if (!dialog || dialog.closest('[inert]')) {
      return
    }

    if (dialog.open) {
      event.preventDefault()
      dialog.close()
    } else if (document.querySelector('dialog:modal') === null) {
      event.preventDefault()
      dialog.showModal()
    }
  })

  useEffect(function () {
    function onKeyDown(event: KeyboardEvent) {
      onShortcut(event)
    }

    document.addEventListener('keydown', onKeyDown)

    return function () {
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.currentTarget.value)
    listbox.reset()
  }

  async function onDialogClose(event: SyntheticEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget

    onClose?.(event)

    // The list must not change while the dialog fades out. Opening it again
    // cancels the fade, which also ends the wait.
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished))

    setQuery('')
    listbox.reset()
  }

  return (
    <Dialog {...props} className={joinClassNames(styles.root, className)} onClose={onDialogClose}>
      <div ref={contentReference} className={styles.content}>
        <Input
          ref={setAutoFocus}
          type="text"
          role="combobox"
          autoComplete="off"
          placeholder={searchLabel}
          aria-label={searchLabel}
          aria-autocomplete="list"
          aria-expanded
          aria-controls={listbox.id}
          aria-activedescendant={listbox.activeId}
          value={query}
          onChange={onInput}
          onKeyDown={listbox.onKeyDown}
        />
        <div className={styles.list}>
          <Listbox
            listbox={listbox}
            label={resultsLabel}
            groups={matches}
            isBusy={isBusy}
            emptyLabel={emptyLabel}
          />
        </div>
        <ListboxStatus
          count={isBusy ? undefined : count}
          resultsLabel={resultsLabel}
          emptyLabel={emptyLabel}
        />
      </div>
    </Dialog>
  )
}
