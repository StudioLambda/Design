import { type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { Icon } from 'design:components/Icon'
import { LoadingImage } from 'design:components/LoadingImage'
import { Skeleton } from 'design:components/Skeleton'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Image.module.css'

/**
 * Other files for the same picture, for the browser to choose from.
 *
 * @example
 * const source: ImageSource = { type: 'image/avif', srcSet: '/lisbon.avif' }
 */
export type ImageSource = Pick<ComponentProps<'source'>, 'srcSet' | 'type' | 'media' | 'sizes'>

/**
 * Props for the Image component, extending the native image attributes,
 * including `ref`.
 *
 * @example
 * const props: ImageProps = { src: '/lisbon.jpg', alt: 'Roofs of Lisbon at dusk' }
 * const view = <Image {...props} />
 */
export interface ImageProps extends ComponentProps<'img'> {
  /**
   * What the picture shows, in words. It also takes its place if it fails
   * to load. Use an empty text for one that only decorates.
   *
   * @example
   * const view = <Image src="/lisbon.jpg" alt="Roofs of Lisbon at dusk" />
   */
  readonly alt: string

  /**
   * Its width divided by its height, which keeps its place before it
   * loads. A picture of another shape is cropped. Defaults to that of
   * `width` and `height`, or to 3 / 2 without them.
   *
   * @example
   * const view = <Image src="/lisbon.jpg" alt="Roofs of Lisbon" ratio={16 / 9} />
   */
  readonly ratio?: number

  /**
   * How a picture of another shape fills the place: `cover` crops it, and
   * `contain` shows all of it. Defaults to `cover`.
   *
   * @example
   * const view = <Image src="/lamp.png" alt="A desk lamp" ratio={1} fit="contain" />
   */
  readonly fit?: 'cover' | 'contain'

  /**
   * Address of a small version, which shows blurred until the picture is
   * there. A width of 32 pixels is enough, also as a `data:` address.
   * Defaults to none, which shows a Skeleton.
   *
   * @example
   * const view = <Image src="/lisbon.jpg" preview="/lisbon-32.jpg" alt="Roofs of Lisbon" />
   */
  readonly preview?: string

  /**
   * The picture in other formats, best first, or another picture for some
   * screens with `media`. The browser takes the first that it can show,
   * and `src` when there is none. For other widths of one format,
   * `srcSet` is enough. Defaults to none.
   *
   * @example
   * const sources = [{ type: 'image/avif', srcSet: '/lisbon.avif' }]
   * const view = <Image src="/lisbon.jpg" sources={sources} alt="Roofs of Lisbon" />
   */
  readonly sources?: readonly ImageSource[]

  /**
   * Loads the picture at once and before others, and shows it as it
   * arrives. For the main picture that is in view from the start, so at
   * most one on a page. Defaults to `false`, which waits until it is near
   * the screen.
   *
   * @example
   * const view = <Image src="/lisbon.jpg" alt="Roofs of Lisbon" priority />
   */
  readonly priority?: boolean

  /**
   * Text below the picture, which belongs to it. Defaults to none.
   *
   * @example
   * const view = <Image src="/lisbon.jpg" alt="Roofs at dusk" caption="Lisbon, 2024" />
   */
  readonly caption?: ReactNode
}

/**
 * Renders a picture that is as wide as its parent, over a placeholder of
 * the same size, so nothing moves when it arrives. It is requested when it
 * gets near the screen.
 *
 * With a `srcSet`, the browser picks the width that fits the place of the
 * picture. One that cannot measure it, or a picture with `priority`,
 * takes it to be as wide as the window. Pass `sizes` when it is not.
 *
 * `className` and `style` go to the element around it all, and the rest to
 * the image.
 *
 * @param props - Native image attributes, the files and the caption.
 *
 * @example
 * const view = <Image src="/lisbon.jpg" alt="Roofs at dusk" caption="Lisbon, 2024" />
 *
 * @example
 * const view = (
 *   <Image
 *     src="/lisbon-1280.jpg"
 *     srcSet="/lisbon-640.jpg 640w, /lisbon-1280.jpg 1280w, /lisbon-2560.jpg 2560w"
 *     preview="/lisbon-32.jpg"
 *     alt="Roofs of Lisbon at dusk"
 *   />
 * )
 */
export function Image({
  alt,
  width,
  height,
  ratio = width !== undefined && height !== undefined ? Number(width) / Number(height) : 3 / 2,
  fit,
  preview,
  sources = [],
  priority = false,
  loading = priority ? 'eager' : 'lazy',
  fetchPriority = priority ? 'high' : undefined,
  sizes = loading === 'lazy' ? 'auto, 100vw' : undefined,
  caption,
  className,
  style,
  ...props
}: ImageProps) {
  const Element = caption === undefined ? 'div' : 'figure'

  return (
    <Element className={joinClassNames(styles.root, className)} style={style}>
      <div className={styles.frame} data-fit={fit} style={{ '--_ratio': ratio } as CSSProperties}>
        <picture>
          {sources.map((source) => (
            <source key={`${source.media} ${source.type}`} sizes={sizes} {...source} />
          ))}
          <LoadingImage
            {...props}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            fetchPriority={fetchPriority}
            sizes={sizes}
            className={styles.image}
          />
        </picture>
        {preview === undefined ? (
          <Skeleton shape="block" className={styles.placeholder} />
        ) : (
          <img className={styles.placeholder} src={preview} alt="" loading={loading} />
        )}
        {/* The image keeps its text for screen readers. */}
        <div className={styles.fallback} aria-hidden="true">
          <Icon path="M4.5 3h9A1.5 1.5 0 0 1 15 4.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3ZM3 12l3.5-3.5L13 15M10 12l1.5-1.5L15 14" />
          {alt}
        </div>
      </div>
      {caption !== undefined && <figcaption className={styles.caption}>{caption}</figcaption>}
    </Element>
  )
}
