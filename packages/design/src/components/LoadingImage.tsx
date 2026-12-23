'use client'

import {
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type SyntheticEvent,
} from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './LoadingImage.module.css'

/**
 * Renders a native `<img>` that fades in once it is loaded, and hides
 * when it cannot be, so that what its parent draws behind it shows. It is
 * internal, and shared by Avatar and Image.
 *
 * Its state is in `data-status`: `loading`, `loaded` or `failed`. The
 * server cannot know it and leaves it out, and then the picture just
 * shows. One that arrived before hydration stays as it is, and one that
 * is not lazy shows as it arrives.
 *
 * @param props - Native image attributes, including `ref`.
 *
 * @example
 * const view = <LoadingImage src="/ana.jpg" alt="" />
 */
export function LoadingImage({
  src,
  alt,
  className,
  onLoad,
  onError,
  ref,
  ...props
}: ComponentProps<'img'>) {
  const image = useRef<HTMLImageElement>(null)
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>()

  useImperativeHandle(ref, () => image.current as HTMLImageElement)

  // Its events may have fired before hydration, so the first state is read from the element.
  // When `src` changes, the browser keeps the old picture until the events of the new one.
  useLayoutEffect(function () {
    if (image.current === null) {
      return
    }

    const { complete, naturalWidth } = image.current

    if (complete) {
      setStatus(naturalWidth > 0 ? 'loaded' : 'failed')
    } else if (naturalWidth === 0) {
      // With a width, part of the picture may be on screen already, and it stays.
      setStatus('loading')
    }
  }, [])

  function onImageLoad(event: SyntheticEvent<HTMLImageElement>) {
    setStatus('loaded')
    onLoad?.(event)
  }

  function onImageError(event: SyntheticEvent<HTMLImageElement>) {
    setStatus('failed')
    onError?.(event)
  }

  return (
    <img
      loading="lazy"
      {...props}
      ref={image}
      src={src}
      alt={alt}
      className={joinClassNames(styles.root, className)}
      data-status={status}
      onLoad={onImageLoad}
      onError={onImageError}
    />
  )
}
