import { type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { Heading } from 'design:components/Heading'
import { Text } from 'design:components/Text'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Tile.module.css'

/**
 * Props for the Tile component, extending the native `div` attributes,
 * including `ref`. They go to the outer element.
 *
 * @example
 * const props: TileProps = { title: 'Lisbon', href: '/lisbon/', children: 'A photograph' }
 * const view = <Tile {...props} />
 */
export interface TileProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * What is on display, centered on the recessed surface. With an `href`
   * it cannot be used, because the whole tile is one link.
   *
   * @example
   * const view = <Tile title="Lisbon"><img src="/lisbon.jpg" alt="" /></Tile>
   */
  readonly children: ReactNode

  /**
   * Names it, below the surface.
   *
   * @example
   * const view = <Tile title="Lisbon">{photo}</Tile>
   */
  readonly title: ReactNode

  /**
   * Says more in a line or two, below the title. Defaults to nothing.
   *
   * @example
   * const view = <Tile title="Lisbon" description="Twelve photographs">{photo}</Tile>
   */
  readonly description?: ReactNode

  /**
   * Where the tile goes. The title is the link, and all of the tile can
   * be pressed. Defaults to no link.
   *
   * @example
   * const view = <Tile title="Lisbon" href="/lisbon/">{photo}</Tile>
   */
  readonly href?: string

  /**
   * Level of the title in the outline of the page. Defaults to 3.
   *
   * @example
   * const view = <Tile level={2} title="Lisbon">{photo}</Tile>
   */
  readonly level?: 2 | 3 | 4 | 5 | 6

  /**
   * Element to render. Use `li` inside a list, and `article` when the
   * content makes sense on its own. Defaults to `div`.
   *
   * @example
   * const view = <ul><Tile as="li" title="Lisbon">{photo}</Tile></ul>
   */
  readonly as?: 'div' | 'article' | 'li'

  /**
   * Style of the recessed surface, for a `viewTransitionName` that it
   * shares with the page it goes to.
   *
   * @example
   * const view = (
   *   <Tile title="Lisbon" stageStyle={{ viewTransitionName: 'lisbon' }}>{photo}</Tile>
   * )
   */
  readonly stageStyle?: CSSProperties
}

/**
 * Renders a piece of a gallery: something on display on a recessed
 * surface, with its name below. A Card holds content to read, and a Tile
 * shows a thing and leads to it.
 *
 * Tiles in one row of a grid share their height.
 *
 * @param props - Native `div` attributes, the content and its words.
 *
 * @example
 * const view = (
 *   <Tile title="Lisbon" description="Twelve photographs" href="/lisbon/">
 *     <img src="/lisbon.jpg" alt="" />
 *   </Tile>
 * )
 */
export function Tile({
  title,
  description,
  href,
  level = 3,
  as = 'div',
  stageStyle,
  className,
  children,
  ...props
}: TileProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element className={joinClassNames(styles.root, className)} {...props}>
      <div className={styles.stage} style={stageStyle} inert={href !== undefined}>
        {children}
      </div>
      <div>
        <Heading level={level} size="subhead">
          {href === undefined ? (
            title
          ) : (
            <a className={styles.link} href={href}>
              {title}
            </a>
          )}
        </Heading>
        {description !== undefined && (
          <Text size="small" tone="soft">
            {description}
          </Text>
        )}
      </div>
    </Element>
  )
}
