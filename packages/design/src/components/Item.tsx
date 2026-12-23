import { type ComponentProps, type ReactNode } from 'react'
import { Text } from 'design:components/Text'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Item.module.css'

/**
 * Props for the Item component, extending the native `div` attributes,
 * including `ref`. They go to the outer element.
 *
 * @example
 * const props: ItemProps = { title: 'Ana Puig', description: 'Owner' }
 * const view = <Item {...props} />
 */
export interface ItemProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /**
   * What it is.
   *
   * @example
   * const view = <Item title="Ana Puig" />
   */
  readonly title: ReactNode

  /**
   * What goes before the words, such as an Avatar or an icon. An icon
   * gets a round fill. Defaults to nothing.
   *
   * @example
   * const view = <Item title="Ana Puig" media={<Avatar name="Ana Puig" aria-hidden />} />
   */
  readonly media?: ReactNode

  /**
   * Says more, below the title. Defaults to nothing.
   *
   * @example
   * const view = <Item title="Ana Puig" description="Owner" />
   */
  readonly description?: ReactNode

  /**
   * What goes after the words: buttons, a Switch, a Badge or a time. In a
   * narrow row it goes below them. Defaults to nothing.
   *
   * @example
   * const view = <Item title="Ana Puig" actions={<Button>Invite</Button>} />
   */
  readonly actions?: ReactNode

  /**
   * Where it goes. The title is the link, and all of the item can be
   * pressed, apart from its actions. Defaults to no link.
   *
   * @example
   * const view = <Item title="Ana Puig" href="/people/ana/" />
   */
  readonly href?: string

  /**
   * Use `row` in a list, and `column` for a centered one that fills an
   * empty place and says what will be there. Defaults to `row`.
   *
   * @example
   * const view = <Item direction="column" title="No projects yet" />
   */
  readonly direction?: 'row' | 'column'

  /**
   * Element to render. Use `li` inside a list, such as a Stack or a
   * Timeline. Defaults to `div`.
   *
   * @example
   * const view = <Stack as="ul" gap="tiny"><Item as="li" title="Ana Puig" /></Stack>
   */
  readonly as?: 'div' | 'li'
}

/**
 * Renders one thing in words, with something before and after them: a
 * person in a list, a setting with its control, an event of a Timeline, or
 * what an empty place says.
 *
 * @param props - Native `div` attributes, the four parts and the link.
 *
 * @example
 * const view = (
 *   <Item
 *     media={<Avatar name="Ana Puig" aria-hidden />}
 *     title="Ana Puig"
 *     description="Owner"
 *     actions={<Button>Message</Button>}
 *   />
 * )
 */
export function Item({
  title,
  media,
  description,
  actions,
  href,
  direction = 'row',
  as = 'div',
  className,
  ...props
}: ItemProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.root, className)}
      data-direction={direction}
      {...props}>
      {media !== undefined && (
        <div className={styles.media} data-media>
          {media}
        </div>
      )}
      <div className={styles.words}>
        <Text as="div" size={direction === 'row' ? 'small' : 'body'} className={styles.title}>
          {href === undefined ? (
            title
          ) : (
            <a className={styles.link} href={href}>
              {title}
            </a>
          )}
        </Text>
        {description !== undefined && (
          <Text as="div" size="small" tone="soft">
            {description}
          </Text>
        )}
      </div>
      {actions !== undefined && <div className={styles.actions}>{actions}</div>}
    </Element>
  )
}
