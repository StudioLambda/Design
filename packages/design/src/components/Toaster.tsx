'use client'

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { ToastItem } from 'design:components/ToastItem'
import { toastStore } from 'design:components/toast'
import { pickVisible, type Toast } from 'design:components/toastStore'
import { joinClassNames } from 'design:joinClassNames'
import { glide } from 'design:springs'
import styles from './Toaster.module.css'

/**
 * Props for the Toaster component, extending the native `section`
 * attributes, including `ref`. All are optional.
 *
 * @example
 * const props: ToasterProps = { placement: 'bottom' }
 * const view = <Toaster {...props} />
 */
export interface ToasterProps extends Omit<ComponentProps<'section'>, 'aria-label' | 'children'> {
  /**
   * Edge of the screen that the toasts are at, in its middle. Defaults
   * to `top`.
   *
   * @example
   * const view = <Toaster placement="bottom" />
   */
  readonly placement?: 'top' | 'bottom'

  /**
   * Accessible name of the region that holds the toasts. Name the key
   * that reaches it too. Defaults to `Notifications (F8)`.
   *
   * @example
   * const view = <Toaster label="Notificacions (F8)" />
   */
  readonly label?: string

  /**
   * Accessible name of the button that dismisses a held toast. Defaults
   * to `Dismiss`.
   *
   * @example
   * const view = <Toaster dismissLabel="Descarta" />
   */
  readonly dismissLabel?: string
}

/**
 * Renders the place where `toast` shows its messages. Put one in the
 * layout of the app. When several are mounted, the first one shows
 * every toast. At most three show at once, with a count of the rest.
 *
 * It is above everything else, and moves into a modal dialog while one
 * is open, because the browser makes the rest of the page inert. The
 * countdown stops while the pointer or the focus is in it, and while the
 * page is hidden. F8 moves the focus into it and back, Escape dismisses
 * the toast that has the focus, and so does a drag to the side or
 * towards the edge.
 *
 * @param props - Native `section` attributes, the placement and labels.
 *
 * @example
 * const view = (
 *   <body>
 *     <main>{children}</main>
 *     <Toaster />
 *   </body>
 * )
 */
export function Toaster(props: ToasterProps) {
  const [self] = useState(() => ({}))
  const [dialog, setDialog] = useState<Element | null>(null)
  const isShown = useToasts().toaster === self

  useEffect(() => toastStore.register(self), [self])

  useEffect(
    function () {
      if (!isShown) {
        return
      }

      function followDialog() {
        setDialog([...document.querySelectorAll('dialog:modal')].at(-1) ?? null)
      }

      followDialog()
      // It does not bubble, so it is caught on its way down.
      document.addEventListener('toggle', followDialog, true)

      // A dialog that is removed while open says nothing, so each change looks again.
      const unsubscribe = toastStore.subscribe(followDialog)

      return function () {
        unsubscribe()
        document.removeEventListener('toggle', followDialog, true)
      }
    },
    [isShown]
  )

  if (!isShown) {
    return null
  }

  return dialog === null ? <ToastList {...props} /> : createPortal(<ToastList {...props} />, dialog)
}

function useToasts() {
  return useSyncExternalStore(toastStore.subscribe, toastStore.getSnapshot, toastStore.getSnapshot)
}

/**
 * Renders the toasts in the top layer, with the live regions that say
 * them. The regions are apart from the list, and always there, because
 * screen readers miss a region that arrives with its message.
 */
function ToastList({
  placement = 'top',
  label = 'Notifications (F8)',
  dismissLabel = 'Dismiss',
  className,
  ...props
}: ToasterProps) {
  const snapshot = useToasts()
  const visible = pickVisible(snapshot)
  const waiting = snapshot.toasts.length - visible.length
  const list = useRef<HTMLOListElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const spoken = snapshot.toasts.find((toast) => toast.id === snapshot.spokenId)

  useEffect(function () {
    const section = list.current?.parentElement

    if (section?.matches(':popover-open') === false) {
      section.showPopover()
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') {
        toastStore.pause('hidden')
      } else {
        toastStore.resume('hidden')
      }
    }

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== 'F8') {
        return
      }

      if (list.current?.contains(document.activeElement)) {
        event.preventDefault()
        opener.current?.focus()

        return
      }

      const latest = toastStore.getSnapshot().toasts.at(-1)

      if (latest !== undefined) {
        event.preventDefault()
        findItem(list.current, latest.id)?.focus()
      }
    }

    onVisibilityChange()
    document.addEventListener('visibilitychange', onVisibilityChange)
    document.addEventListener('keydown', onKeyDown)

    return function () {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      document.removeEventListener('keydown', onKeyDown)
      toastStore.resume('hidden')
      toastStore.resume('pointer')
      toastStore.resume('focus')
      toastStore.resume('drag')
    }
  }, [])

  /**
   * Removes a toast. When it had the focus, that goes to its neighbour,
   * or back to where it was before.
   */
  function dismiss(id: string) {
    if (findItem(list.current, id)?.contains(document.activeElement)) {
      const index = visible.findIndex((toast) => toast.id === id)
      const neighbour = visible[index - 1] ?? visible[index + 1]
      const target = neighbour === undefined ? opener.current : findItem(list.current, neighbour.id)

      target?.focus()
    }

    toastStore.dismiss(id)
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const id =
      event.target instanceof Element ? event.target.closest('li')?.dataset.toast : undefined

    if (event.key === 'Escape' && id !== undefined) {
      // The key is spent here, so a dialog around the toasts stays open.
      event.preventDefault()
      event.stopPropagation()
      dismiss(id)
    }
  }

  function onPointerEnter(event: PointerEvent<HTMLElement>) {
    // A finger that lifts outside the toast would leave it paused.
    if (event.pointerType !== 'touch') {
      toastStore.pause('pointer')
    }
  }

  function onPointerLeave() {
    toastStore.resume('pointer')
  }

  function onFocus(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      opener.current = event.relatedTarget instanceof HTMLElement ? event.relatedTarget : null
    }

    if (event.target.matches(':focus-visible')) {
      toastStore.pause('focus')
    }
  }

  function onBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      toastStore.resume('focus')
    }
  }

  return (
    <section
      {...props}
      popover="manual"
      className={joinClassNames(styles.root, className)}
      data-placement={placement}
      aria-label={label}>
      <div className={styles.spoken} role="status">
        {spoken && spoken.status !== 'error' && toWords(spoken)}
      </div>
      <div className={styles.spoken} role="alert">
        {spoken?.status === 'error' && toWords(spoken)}
      </div>
      <MotionConfig reducedMotion="user" transition={glide}>
        {/* A fixed parent, so motion does not take a scroll of the page for a move. */}
        <motion.ol
          ref={list}
          layoutRoot
          className={styles.list}
          onKeyDown={onKeyDown}
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          onFocus={onFocus}
          onBlur={onBlur}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((toast) => (
              <ToastItem
                key={toast.key}
                toast={toast}
                placement={placement}
                dismissLabel={dismissLabel}
                onDismiss={dismiss}
              />
            ))}
            {waiting > 0 && (
              <motion.li
                key="waiting"
                layout="position"
                className={styles.waiting}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}>
                +{waiting}
              </motion.li>
            )}
          </AnimatePresence>
        </motion.ol>
      </MotionConfig>
    </section>
  )
}

/**
 * Writes a toast as it is read aloud. The count makes a message that
 * repeats differ from the last, which a live region needs to say it.
 */
function toWords({ title, description, count }: Toast) {
  return [title, description, count > 1 ? `×${count}` : undefined]
    .filter((part) => part !== undefined)
    .join('. ')
}

function findItem(list: HTMLElement | null, id: string) {
  return list?.querySelector<HTMLElement>(`[data-toast="${CSS.escape(id)}"]`)
}
