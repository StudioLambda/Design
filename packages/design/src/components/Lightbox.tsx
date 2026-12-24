'use client'

import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type SyntheticEvent,
} from 'react'
import { Button } from 'design:components/Button'
import { Icon } from 'design:components/Icon'
import { Image } from 'design:components/Image'
import { useControlled } from 'design:hooks/useControlled'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Lightbox.module.css'

/**
 * How far a pointer goes sideways to turn to another picture, and how far
 * it may stray and still be a press, in pixels.
 */
const swipeDistance = 40
const pressDistance = 8

/**
 * Props for the Lightbox component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: LightboxProps = {
 *   children: <a href="/lisbon-2560.jpg"><Image src="/lisbon-640.jpg" alt="Lisbon" /></a>,
 * }
 * const view = <Lightbox {...props} />
 */
export interface LightboxProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /**
   * The picture that is open, when the caller keeps it, such as in the
   * address of the page. It counts from 0 in the order of the page, and
   * `null` is none. Leave it out to let the component keep it.
   *
   * @example
   * const view = <Lightbox value={index} onChange={setIndex}>{pictures}</Lightbox>
   */
  readonly value?: number | null

  /**
   * The picture that is open at first, when the component keeps it.
   * Defaults to `null`, which is none.
   *
   * @example
   * const view = <Lightbox defaultValue={0}>{pictures}</Lightbox>
   */
  readonly defaultValue?: number | null

  /**
   * Called when a picture opens, when the visitor goes to another one,
   * and with `null` when it closes.
   *
   * @example
   * const view = <Lightbox value={index} onChange={setIndex}>{pictures}</Lightbox>
   */
  readonly onChange?: (value: number | null) => void

  /**
   * Name of the full view for screen readers. Defaults to `Pictures`.
   *
   * @example
   * const view = <Lightbox label="Fotografies">{pictures}</Lightbox>
   */
  readonly label?: string

  /**
   * Name of the button that goes back. Defaults to `Previous`.
   *
   * @example
   * const view = <Lightbox previousLabel="Anterior">{pictures}</Lightbox>
   */
  readonly previousLabel?: string

  /**
   * Name of the button that goes on. Defaults to `Next`.
   *
   * @example
   * const view = <Lightbox nextLabel="Següent">{pictures}</Lightbox>
   */
  readonly nextLabel?: string

  /**
   * Name of the button that closes the view. Defaults to `Close`.
   *
   * @example
   * const view = <Lightbox closeLabel="Tanca">{pictures}</Lightbox>
   */
  readonly closeLabel?: string
}

/**
 * What is known of a picture from its link in the page.
 */
interface Picture {
  readonly index: number
  readonly total: number
  readonly src: string
  readonly preview: string
  readonly alt: string
  readonly ratio: number

  /**
   * The side it comes in from: 1 for the end, -1 for the start, and 0 for
   * one that grows out of the page.
   */
  readonly direction: number
}

/**
 * Opens the pictures in it at full size. Each one is a link to the large
 * file around an Image with the small one, in any layout, so before
 * JavaScript loads the link just goes to the file. Links without a picture
 * are left alone.
 *
 * The picture grows out of its place in the page and goes back to it, and
 * the small file shows until the large one is there. Give both files the
 * same shape. The buttons, the arrow keys and a swipe go to the next one,
 * around at the ends. Escape and a press on the picture close it, and the
 * focus goes to the link of the last one that was open.
 *
 * To keep the open picture in the address, pass `value` from it and change
 * the address in `onChange`.
 *
 * @param props - Native `div` attributes, the open picture and the labels.
 *
 * @example
 * const view = (
 *   <Lightbox>
 *     <Grid columns={3}>
 *       <a href="/lisbon-2560.jpg"><Image src="/lisbon-640.jpg" alt="Roofs at dusk" /></a>
 *       <a href="/porto-2560.jpg"><Image src="/porto-640.jpg" alt="The bridge" /></a>
 *     </Grid>
 *   </Lightbox>
 * )
 */
export function Lightbox({
  value,
  defaultValue = null,
  onChange,
  label = 'Pictures',
  previousLabel = 'Previous',
  nextLabel = 'Next',
  closeLabel = 'Close',
  className,
  onClick,
  children,
  ref,
  ...props
}: LightboxProps) {
  const root = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  // The link that the open picture came out of.
  const origin = useRef<HTMLAnchorElement>(null)
  const pressedAt = useRef<{ x: number; y: number }>(null)
  const [index, setIndex] = useControlled({ value, defaultValue, onChange })
  // It stays after closing, so that it is there on its way back.
  const [picture, setPicture] = useState<Picture>()

  useImperativeHandle(ref, () => root.current as HTMLDivElement)

  useLayoutEffect(
    function () {
      const links = findLinks(root.current)
      const link = index === null ? undefined : links[index]

      if (index !== null && link !== undefined) {
        setPicture((previous) =>
          readPicture(link, index, links.length, isShown(dialog.current) ? previous : undefined)
        )
      } else if (dialog.current !== null && isShown(dialog.current)) {
        close(dialog.current, frame.current, origin.current)
      }
    },
    [index]
  )

  useLayoutEffect(
    function () {
      if (picture === undefined || dialog.current === null || frame.current === null) {
        return
      }

      const link = findLinks(root.current)[picture.index]

      if (link === undefined) {
        return
      }

      // The picture left its place, so that place is empty.
      origin.current?.style.removeProperty('opacity')
      origin.current = link
      link.style.opacity = '0'

      if (!isShown(dialog.current)) {
        open(dialog.current, frame.current, link)
      }
    },
    [picture]
  )

  useEffect(function () {
    const element = dialog.current

    return function () {
      element?.removeAttribute('data-shown')
      element?.close()
      origin.current?.style.removeProperty('opacity')
    }
  }, [])

  function onRootClick(event: MouseEvent<HTMLDivElement>) {
    onClick?.(event)

    const link = event.target instanceof Element ? event.target.closest('a') : null
    const next = findLinks(root.current).findIndex((item) => item === link)
    // These open the file in another tab or window, or download it.
    const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

    if (next === -1 || isModified || event.defaultPrevented) {
      return
    }

    event.preventDefault()
    setIndex(next)
  }

  function turn(step: 1 | -1) {
    if (picture !== undefined && index !== null) {
      setIndex((index + step + picture.total) % picture.total)
    }
  }

  function requestClose() {
    // On its way out it is closed already.
    if (index !== null) {
      setIndex(null)
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    const isArrow = event.key === 'ArrowLeft' || event.key === 'ArrowRight'

    // With a modifier it is a shortcut of the browser: Alt and an arrow go back a page.
    if (!isArrow || event.altKey || event.ctrlKey || event.metaKey) {
      return
    }

    event.preventDefault()
    turn(isForward(event.currentTarget, event.key === 'ArrowRight') ? 1 : -1)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    // A second finger is a pinch, which is neither a swipe nor a press.
    pressedAt.current =
      event.isPrimary && event.button === 0 ? { x: event.clientX, y: event.clientY } : null

    if (pressedAt.current !== null) {
      event.currentTarget.setPointerCapture(event.pointerId)
    }
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pressedAt.current === null) {
      return
    }

    const x = event.clientX - pressedAt.current.x
    const y = event.clientY - pressedAt.current.y

    pressedAt.current = null

    if (Math.abs(x) > swipeDistance && Math.abs(x) > Math.abs(y)) {
      turn(isForward(event.currentTarget, x < 0) ? 1 : -1)
    } else if (Math.hypot(x, y) < pressDistance) {
      requestClose()
    }
  }

  function onPointerCancel() {
    pressedAt.current = null
  }

  function onCancel(event: SyntheticEvent<HTMLDialogElement>) {
    // It closes when the value changes, which the caller may not do.
    event.preventDefault()
    requestClose()
  }

  function onLoad({ currentTarget }: SyntheticEvent<HTMLImageElement>) {
    const { naturalWidth, naturalHeight } = currentTarget

    if (picture !== undefined && index !== null && naturalHeight > 0) {
      setPicture({ ...picture, ratio: naturalWidth / naturalHeight })
    }
  }

  return (
    <div
      ref={root}
      className={joinClassNames(styles.root, className)}
      onClick={onRootClick}
      {...props}>
      {children}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={label}
        onCancel={onCancel}
        // The browser can close it without asking, on a second Escape.
        onClose={requestClose}
        onKeyDown={onKeyDown}>
        {picture !== undefined && (
          <>
            <div
              className={styles.stage}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}>
              <div
                ref={frame}
                className={styles.frame}
                style={{ '--_ratio': picture.ratio } as CSSProperties}>
                <div key={picture.index} data-direction={picture.direction}>
                  <Image
                    src={picture.src}
                    preview={picture.preview}
                    alt={picture.alt}
                    ratio={picture.ratio}
                    priority
                    draggable={false}
                    onLoad={onLoad}
                  />
                </div>
              </div>
            </div>
            <div className={styles.bar}>
              {picture.total > 1 && (
                <>
                  <Button
                    label={previousLabel}
                    icon={<Icon path="M11 4 6 9l5 5" />}
                    onClick={() => turn(-1)}
                  />
                  <Button
                    label={nextLabel}
                    icon={<Icon path="m7 4 5 5-5 5" />}
                    onClick={() => turn(1)}
                  />
                </>
              )}
              <Button
                label={closeLabel}
                icon={<Icon path="m4.5 4.5 9 9m0-9-9 9" />}
                onClick={requestClose}
              />
            </div>
            {/* The focus stays on the button, so the new picture has to be announced. */}
            <p className={styles.status} role="status">
              {picture.alt}
            </p>
          </>
        )}
      </dialog>
    </div>
  )
}

/**
 * Lists the links around a picture, in the order of the page. The copies
 * that a Carousel makes to go around are inert, and do not count.
 */
function findLinks(root: HTMLElement | null) {
  return [...(root?.querySelectorAll('a') ?? [])].filter(
    (link) => link.querySelector('img') !== null && link.closest('[inert]') === null
  )
}

/**
 * Reads what a link and its small picture say about the large one.
 */
function readPicture(
  link: HTMLAnchorElement,
  index: number,
  total: number,
  previous: Picture | undefined
): Picture {
  const image = link.querySelector('img') as HTMLImageElement
  const { width, height } = image.getBoundingClientRect()
  const isLoaded = image.naturalHeight > 0

  return {
    index,
    total,
    src: link.href,
    preview: image.currentSrc || image.src,
    alt: image.alt,
    // The place of a picture in the page can crop it, so its file goes first.
    ratio: isLoaded ? image.naturalWidth / image.naturalHeight : width / height || 1,
    direction: previous === undefined ? 0 : getDirection(previous.index, index, total),
  }
}

/**
 * Tells which way a change goes: 1 to a later picture and -1 to an
 * earlier one. From one end to the other it goes around.
 */
function getDirection(from: number, to: number, total: number) {
  const isAround = total > 2 && Math.abs(to - from) === total - 1

  return to > from === isAround ? -1 : 1
}

/**
 * Tells whether something towards the right goes on, or towards the left
 * where the text runs from right to left.
 */
function isForward(element: Element, isRight: boolean) {
  return (getComputedStyle(element).direction === 'rtl') !== isRight
}

/**
 * Tells whether the picture is in the dialog, and not on its way back.
 */
function isShown(dialog: HTMLDialogElement | null) {
  return dialog?.dataset.shown !== undefined
}

/**
 * Shows the dialog with the picture over its link, from where the
 * stylesheet takes it to its place.
 */
function open(dialog: HTMLDialogElement, frame: HTMLElement, link: Element) {
  // It is still open when another picture opens before the last one is back.
  if (!dialog.open) {
    // Or the dialog gives the focus back to the link that opened it, and a Carousel around that
    // one would follow. The focus goes to the last picture instead.
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }

    dialog.showModal()
  }

  frame.style.transition = 'none'
  placeOver(frame, link)
  // Reading the layout makes this the place that the transition starts from.
  frame.getBoundingClientRect()
  frame.style.transition = ''
  dialog.dataset.shown = ''
}

/**
 * Sends the picture back to its link. Once it is there the dialog closes,
 * and the link shows again and takes the focus. Only some browsers can
 * animate a dialog that is closed already.
 */
function close(dialog: HTMLDialogElement, frame: HTMLElement | null, link: HTMLElement | null) {
  if (frame === null || link === null) {
    delete dialog.dataset.shown
    dialog.close()

    return
  }

  link.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  placeOver(frame, link)
  delete dialog.dataset.shown

  void Promise.allSettled(frame.getAnimations().map(({ finished }) => finished)).then(function () {
    // Unless it was opened again on the way.
    if (!isShown(dialog)) {
      dialog.close()
      link.style.removeProperty('opacity')
      link.focus({ preventScroll: true })
    }
  })
}

/**
 * Writes the way from the place of the picture in the dialog to its place
 * in the page: how far, how much smaller, and how much is cut off there.
 */
function placeOver(frame: HTMLElement, link: Element) {
  const image = link.querySelector('img') ?? link
  const from = image.getBoundingClientRect()
  // Not its box on screen, which moves while it is on the way.
  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = frame
  const scale = Math.max(from.width / offsetWidth, from.height / offsetHeight)

  const place = {
    '--_x': `${from.left + from.width / 2 - offsetLeft - offsetWidth / 2}px`,
    '--_y': `${from.top + from.height / 2 - offsetTop - offsetHeight / 2}px`,
    '--_scale': `${scale}`,
    '--_crop-x': `${(offsetWidth - from.width / scale) / 2}px`,
    '--_crop-y': `${(offsetHeight - from.height / scale) / 2}px`,
  }

  for (const [name, value] of Object.entries(place)) {
    frame.style.setProperty(name, value)
  }
}
