import { type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { Icon } from 'design:components/Icon'
import { LoadingImage } from 'design:components/LoadingImage'
import { Skeleton } from 'design:components/Skeleton'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Image.module.css'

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
 * gets near the screen. Add `loading="eager"` to one that is in view from
 * the start.
 *
 * `className` and `style` go to the element around it all, and the rest to
 * the image.
 *
 * @param props - Native image attributes, the ratio and the caption.
 *
 * @example
 * const view = <Image src="/lisbon.jpg" alt="Roofs at dusk" caption="Lisbon, 2024" />
 */
export function Image({
  alt,
  width,
  height,
  ratio = width !== undefined && height !== undefined ? Number(width) / Number(height) : 3 / 2,
  caption,
  className,
  style,
  ...props
}: ImageProps) {
  const Element = caption === undefined ? 'div' : 'figure'

  return (
    <Element className={joinClassNames(styles.root, className)} style={style}>
      <div className={styles.frame} style={{ '--_ratio': ratio } as CSSProperties}>
        <LoadingImage {...props} alt={alt} width={width} height={height} className={styles.image} />
        <Skeleton shape="block" className={styles.placeholder} />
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
