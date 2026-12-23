import { type Status } from 'design:components/StatusIcon'

/**
 * What happened, which picks the icon of a toast and its color. An `error` stays until
 * it is dismissed, and `loading` until it is updated.
 *
 * @example
 * const status: ToastStatus = 'success'
 */
export type ToastStatus = Status | 'loading'

/**
 * Options for a toast. All of them are optional.
 *
 * @example
 * const options: ToastOptions = { status: 'success', description: 'Everyone can see it.' }
 */
export interface ToastOptions {
  /**
   * Names the toast. Showing another one with the same `id` changes the
   * first in place. Defaults to a new one, which `toast` returns.
   *
   * @example
   * toast('You are offline', { id: 'connection', duration: Infinity })
   */
  readonly id?: string

  /**
   * What happened, which picks the icon. Defaults to `info`.
   *
   * @example
   * toast('Link copied', { status: 'success' })
   */
  readonly status?: ToastStatus

  /**
   * A second line, for what the title cannot hold.
   *
   * @example
   * toast('Post published', { description: 'Everyone can see it.' })
   */
  readonly description?: string

  /**
   * A button in the toast. Pressing it calls `run` inside a transition,
   * with a spinner in the button, and then dismisses the toast. Offer the same thing somewhere else on
   * the page, because a toast goes away.
   *
   * @example
   * toast('Post archived', { action: { label: 'Undo', run: restore } })
   */
  readonly action?: ToastAction

  /**
   * How far a `loading` toast is, from 0 to 1. Leave it out when that
   * is not known.
   *
   * @example
   * toast.update(id, { progress: 0.5 })
   */
  readonly progress?: number

  /**
   * How long it stays, in milliseconds. `Infinity` holds it until it is
   * dismissed. Defaults to 5000, and to `Infinity` for an error, for
   * `loading` and for a toast with an `action`.
   *
   * @example
   * toast('Post archived', { action, duration: 10_000 })
   */
  readonly duration?: number
}

/**
 * The button of a toast.
 *
 * @example
 * const action: ToastAction = { label: 'Undo', run: restore }
 */
export interface ToastAction {
  /**
   * What the button says.
   */
  readonly label: string

  /**
   * Runs once, when it is pressed. It may be a Server Function.
   */
  readonly run: () => Promise<void>
}

/**
 * What to say while a promise is pending, and once it settles.
 *
 * @example
 * const messages: ToastMessages<Post> = {
 *   loading: 'Publishing',
 *   success: (post) => `Published ${post.title}`,
 *   error: 'Your post was not published',
 * }
 */
export interface ToastMessages<Value> {
  /**
   * Title while it is pending.
   */
  readonly loading: string

  /**
   * Title when it resolves, or a function that builds it from the value.
   */
  readonly success: string | ((value: Value) => string)

  /**
   * Title when it rejects, or a function that builds it from the reason.
   */
  readonly error: string | ((reason: unknown) => string)
}

/**
 * A toast on screen.
 */
export interface Toast extends ToastOptions {
  readonly id: string
  readonly title: string
  readonly status: ToastStatus

  /**
   * Identifies the place on screen. A toast that takes the place of
   * another has its own `id` and the same `key`, so the pill changes.
   */
  readonly key: string

  /**
   * How many times the same message was shown in a row.
   */
  readonly count: number
}

/**
 * Everything a Toaster renders. A new object after each change.
 */
export interface ToastSnapshot {
  /**
   * In the order they arrived. At most one of them is not held.
   */
  readonly toasts: readonly Toast[]

  /**
   * The toast whose words changed last, which is the one to announce.
   */
  readonly spokenId: string | undefined

  /**
   * The Toaster that shows the toasts, out of all those mounted.
   */
  readonly toaster: object | undefined
}

/**
 * Why the countdown stands still.
 */
export type PauseReason = 'pointer' | 'focus' | 'drag' | 'hidden'

/**
 * How long a toast that nobody has to answer stays, in milliseconds.
 */
const quickDuration = 5000

/**
 * Tells whether a toast waits for the person or for its result, and so
 * keeps its place until something dismisses it.
 */
export function isHeld(toast: ToastOptions) {
  return getDuration(toast) === Infinity
}

/**
 * How many toasts show at once.
 */
const visibleLimit = 3

/**
 * Picks the toasts to show, so that they never run off the screen: the
 * one that counts down, the one that was just announced, and then the
 * newest. The rest wait, and come back as those are dismissed.
 *
 * @param snapshot - Everything the store holds.
 * @returns The toasts to show, in the order they arrived.
 *
 * @example
 * const visible = pickVisible(store.getSnapshot())
 */
export function pickVisible({ toasts, spokenId }: ToastSnapshot) {
  const urgent = toasts.filter((toast) => !isHeld(toast) || toast.id === spokenId)
  const newest = toasts.filter((toast) => !urgent.includes(toast)).reverse()
  const visible = new Set([...urgent, ...newest].slice(0, visibleLimit))

  return toasts.filter((toast) => visible.has(toast))
}

function getDuration({ duration, status, action }: ToastOptions) {
  const isWaiting = status === 'error' || status === 'loading' || action !== undefined

  return duration ?? (isWaiting ? Infinity : quickDuration)
}

/**
 * Creates the state behind the toasts. It lives outside React, so that
 * any client code can show one. An app has a single store, and tests
 * create their own.
 *
 * At most one toast counts down at a time, so there is one timer.
 *
 * @returns The functions that `toast` offers, and those a Toaster needs.
 *
 * @example
 * const store = createToastStore()
 * const id = store.show('Link copied')
 */
export function createToastStore() {
  const listeners = new Set<() => void>()
  const pauses = new Set<PauseReason>()
  const toasters: object[] = []
  let snapshot: ToastSnapshot = { toasts: [], spokenId: undefined, toaster: undefined }
  let created = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let endsAt = 0
  let remaining = 0

  function change(changes: Partial<ToastSnapshot>) {
    snapshot = { ...snapshot, ...changes }
    listeners.forEach((listener) => listener())
  }

  function findQuick() {
    return snapshot.toasts.find((toast) => !isHeld(toast))
  }

  function startTimer(duration: number) {
    clearTimeout(timer)
    remaining = duration

    if (pauses.size === 0) {
      endsAt = Date.now() + duration

      timer = setTimeout(function () {
        const quick = findQuick()

        if (quick !== undefined) {
          dismiss(quick.id)
        }
      }, duration)
    }
  }

  /**
   * Puts a toast in the place its `key` names, or at the end. One that
   * counts down replaces any other that does.
   */
  function place(toast: Toast, spokenId: string | undefined) {
    const others = snapshot.toasts.filter(
      (other) => other.key === toast.key || isHeld(other) || isHeld(toast)
    )
    const hasPlace = others.some((other) => other.key === toast.key)

    change({
      toasts: hasPlace
        ? others.map((other) => (other.key === toast.key ? toast : other))
        : [...others, toast],
      spokenId,
    })

    if (!isHeld(toast)) {
      startTimer(getDuration(toast))
    } else if (findQuick() === undefined) {
      clearTimeout(timer)
    }
  }

  function createId() {
    created += 1

    return `toast-${created}`
  }

  /**
   * Shows a message. A quick one changes the quick one on screen, and
   * the same message again adds to its count.
   */
  function show(title: string, options: ToastOptions = {}) {
    const { status = 'info', description } = options
    const { toasts } = snapshot

    // Two things that load are two things, even with the same words.
    const repeated =
      options.id === undefined && status !== 'loading'
        ? toasts.find(
            (toast) =>
              toast.title === title && toast.status === status && toast.description === description
          )
        : undefined

    const id = options.id ?? repeated?.id ?? createId()
    const replaced =
      toasts.find((toast) => toast.id === id) ?? (isHeld(options) ? undefined : findQuick())

    place(
      {
        ...options,
        id,
        title,
        status,
        key: replaced?.key ?? createId(),
        count: repeated === undefined ? 1 : repeated.count + 1,
      },
      id
    )

    return id
  }

  /**
   * Changes some of a toast in place, and leaves the rest. Does nothing
   * when it is no longer on screen.
   */
  function update(id: string, changes: Omit<ToastOptions, 'id'> & { readonly title?: string }) {
    const current = snapshot.toasts.find((toast) => toast.id === id)

    if (current === undefined) {
      return
    }

    const next = { ...current, ...changes }
    const isSaidAgain =
      next.title !== current.title ||
      next.description !== current.description ||
      next.status !== current.status

    place({ ...next, count: isSaidAgain ? 1 : current.count }, isSaidAgain ? id : snapshot.spokenId)
  }

  /**
   * Removes a toast, or all of them without an `id`.
   */
  function dismiss(id?: string) {
    const toasts = id === undefined ? [] : snapshot.toasts.filter((toast) => toast.id !== id)

    change({ toasts })

    if (findQuick() === undefined) {
      clearTimeout(timer)
    }

    // What is removed from under the pointer or the focus reports no exit.
    if (toasts.length === 0) {
      pauses.delete('pointer')
      pauses.delete('focus')
      pauses.delete('drag')
    }
  }

  /**
   * Shows a promise as it goes: loading, then its result in the same
   * place. A result still shows when the toast was dismissed meanwhile.
   */
  function promise<Value>(
    pending: Promise<Value>,
    { loading, success, error }: ToastMessages<Value>
  ) {
    const id = show(loading, { id: createId(), status: 'loading' })

    pending.then(
      function (value) {
        show(typeof success === 'function' ? success(value) : success, { id, status: 'success' })
      },
      function (reason: unknown) {
        show(typeof error === 'function' ? error(reason) : error, { id, status: 'error' })
      }
    )

    return pending
  }

  /**
   * Stops the countdown. Each reason has to end before it goes on.
   */
  function pause(reason: PauseReason) {
    if (pauses.size === 0) {
      clearTimeout(timer)
      remaining = endsAt - Date.now()
    }

    pauses.add(reason)
  }

  /**
   * Goes on with the time that was left, once no reason remains.
   */
  function resume(reason: PauseReason) {
    if (pauses.delete(reason) && pauses.size === 0 && findQuick() !== undefined) {
      startTimer(remaining)
    }
  }

  /**
   * Adds a Toaster. The first one shows every toast, and the next takes
   * over when it leaves, so a toast never shows twice.
   */
  function register(toaster: object) {
    toasters.push(toaster)
    change({ toaster: toasters[0] })

    return function () {
      toasters.splice(toasters.indexOf(toaster), 1)
      change({ toaster: toasters[0] })
    }
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)

    return function () {
      listeners.delete(listener)
    }
  }

  function getSnapshot() {
    return snapshot
  }

  return { show, update, dismiss, promise, pause, resume, register, subscribe, getSnapshot }
}
