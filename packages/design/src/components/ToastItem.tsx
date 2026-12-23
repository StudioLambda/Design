'use client'

import { useTransition, useRef, useState, type MouseEvent, type Ref } from 'react'
import { AnimatePresence, motion, useIsPresent, type PanInfo } from 'motion/react'
import { BusyButton } from 'design:components/BusyButton'
import { Icon } from 'design:components/Icon'
import { IconButton } from 'design:components/IconButton'
import { Spinner } from 'design:components/Spinner'
import { toastStore } from 'design:components/toast'
import { isHeld, type Toast } from 'design:components/toastStore'
import styles from './ToastItem.module.css'

/**
 * How far a drag has to go to dismiss a toast, in pixels, and how fast
 * a flick has to be, in pixels per second.
 */
const dismissDistance = 60
const dismissSpeed = 500

/**
 * How a button comes into a toast that is already there, such as when
 * what was loading fails.
 */
const appear = { initial: { opacity: 0 }, animate: { opacity: 1 } }

/**
 * Props for the ToastItem component.
 */
export interface ToastItemProps {
  /**
   * The toast to show.
   */
  readonly toast: Toast

  /**
   * Edge of the screen that it comes from.
   */
  readonly placement: 'top' | 'bottom'

  /**
   * Accessible name of the button that dismisses it.
   */
  readonly dismissLabel: string

  /**
   * Called with the `id` of the toast, to remove it.
   */
  readonly onDismiss: (id: string) => void

  /**
   * The list item. AnimatePresence measures it while it leaves.
   */
  readonly ref?: Ref<HTMLLIElement>
}

/**
 * Renders one toast. The pill changes size with a spring when its words
 * change, while the old icon and words fade into the new ones. A part
 * with the same words stays as it is.
 */
export function ToastItem({ toast, placement, dismissLabel, onDismiss, ref }: ToastItemProps) {
  const { id, title, description, status, action, progress, count } = toast
  const wasDragged = useRef(false)
  const isPresent = useIsPresent()
  const [isRunning, startTransition] = useTransition()
  // Where a swipe was heading, so the toast leaves that way and does not turn back.
  const [swipe, setSwipe] = useState<{ readonly x: number; readonly y: number }>()
  const edge = placement === 'top' ? -1 : 1
  const away = { opacity: 0, scale: 0.9, y: edge * 32 }

  function onAction() {
    // It can still be pressed while it fades out.
    if (!isPresent) {
      return
    }

    startTransition(async function () {
      await action?.run()
      onDismiss(id)
    })
  }

  function onDragStart() {
    wasDragged.current = true
    toastStore.pause('drag')
  }

  function onDragEnd(_event: Event, { offset, velocity }: PanInfo) {
    const isFar = Math.abs(offset.x) > dismissDistance || offset.y * edge > dismissDistance
    const isFast = Math.abs(velocity.x) > dismissSpeed || velocity.y * edge > dismissSpeed

    toastStore.resume('drag')

    if (isFar || isFast) {
      setSwipe({ x: offset.x * 2 + velocity.x * 0.1, y: offset.y * 2 + velocity.y * 0.1 })
      onDismiss(id)
    }
  }

  function onPointerDownCapture() {
    wasDragged.current = false
  }

  function onClickCapture(event: MouseEvent<HTMLLIElement>) {
    // Letting go of a drag over a button also clicks it.
    if (wasDragged.current && event.detail > 0) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <motion.li
      ref={ref}
      layout
      drag
      dragSnapToOrigin
      dragMomentum={false}
      className={styles.root}
      // Here and not in the stylesheet, so motion keeps the corners round while it resizes.
      style={{ borderRadius: 22 }}
      data-toast={id}
      data-status={status}
      tabIndex={-1}
      initial={away}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, ...swipe }}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onPointerDownCapture={onPointerDownCapture}
      onClickCapture={onClickCapture}>
      <motion.span layout="position" className={styles.icon}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={status}
            className={styles.face}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}>
            <ToastIcon status={status} progress={progress} title={title} />
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <motion.div layout="position" className={styles.words}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={JSON.stringify([title, description])}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <p className={styles.title}>{title}</p>
            {description !== undefined && <p className={styles.description}>{description}</p>}
          </motion.div>
        </AnimatePresence>
      </motion.div>
      {count > 1 && (
        <motion.span layout="position" className={styles.count}>
          {/* A new key each time, so that every repeat shows. */}
          <motion.span
            key={count}
            className={styles.bump}
            initial={{ scale: 1.4 }}
            animate={{ scale: 1 }}>
            ×{count}
          </motion.span>
        </motion.span>
      )}
      {action !== undefined && (
        <motion.span layout="position" className={styles.control} {...appear}>
          <BusyButton isBusy={isRunning} onClick={onAction}>
            {action.label}
          </BusyButton>
        </motion.span>
      )}
      {isHeld(toast) && status !== 'loading' && (
        <motion.span layout="position" className={styles.control} {...appear}>
          <IconButton
            label={dismissLabel}
            icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />}
            onClick={() => onDismiss(id)}
          />
        </motion.span>
      )}
    </motion.li>
  )
}

/**
 * What is around the mark of a status. A warning has its own shape, so
 * that it does not depend on its color.
 */
const circle = 'M9 2a7 7 0 1 1 0 14a7 7 0 1 1 0-14Z'
const triangle =
  'M7.7 3.2 2.2 12.7a1.5 1.5 0 0 0 1.3 2.3h11a1.5 1.5 0 0 0 1.3-2.3L10.3 3.2a1.5 1.5 0 0 0-2.6 0Z'

/**
 * The mark of each status.
 */
const marks = {
  info: 'M9 8.5v4M9 5.5v.01',
  success: 'M6 9.25l2.1 2.1L12 7',
  warning: 'M9 7v3M9 12.4v.01',
  error: 'M9 5.25v4.25M9 12.5v.01',
}

function ToastIcon({ status, progress, title }: Pick<Toast, 'status' | 'progress' | 'title'>) {
  if (status !== 'loading') {
    return <Icon path={`${status === 'warning' ? triangle : circle}${marks[status]}`} />
  }

  if (progress === undefined) {
    return <Spinner />
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      role="progressbar"
      aria-label={title}
      aria-valuenow={Math.round(progress * 100)}>
      <circle className={styles.track} cx="9" cy="9" r="7" />
      <circle
        className={styles.ring}
        cx="9"
        cy="9"
        r="7"
        pathLength="1"
        strokeDasharray="1 1"
        strokeDashoffset={1 - progress}
      />
    </svg>
  )
}
