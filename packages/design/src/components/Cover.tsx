import { type ComponentProps, type ReactNode } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import { toVariables, type Responsive } from 'design:responsive'
import styles from './Cover.module.css'
import responsive from './Responsive.module.css'

/**
 * Props for the Cover component, extending the native `div` attributes,
 * including `ref`. What goes over the picture is in `children`.
 *
 * @example
 * const props: CoverProps = {
 *   image: <Image src="/hills.jpg" alt="" />,
 *   children: <Heading>Walk from hut to hut</Heading>,
 * }
 * const view = <Cover {...props} />
 */
export interface CoverProps extends ComponentProps<'div'> {
  /**
   * The picture, as an Image. It fills the Cover, so its own `ratio` and
   * `caption` do not count. Give it an empty `alt` when it only sets the
   * mood.
   *
   * @example
   * const view = <Cover image={<Image src="/hills.jpg" alt="Hills at dawn" />}>Hills</Cover>
   */
  readonly image: ReactNode

  /**
   * Where the contents are. At the `bottom` the picture stays clear above
   * them, and in the `center` all of it is dimmed. Defaults to `bottom`.
   *
   * @example
   * const view = <Cover placement="center" image={<Image src="/hills.jpg" alt="" />}>Hills</Cover>
   */
  readonly placement?: 'bottom' | 'center'

  /**
   * Width divided by height, one for every width or one for each amount of
   * room. It grows taller when the contents need it. Defaults to 4 / 5, and
   * to 2 from the `medium` width.
   *
   * @example
   * const view = <Cover ratio={3} image={<Image src="/hills.jpg" alt="" />}>Hills</Cover>
   */
  readonly ratio?: Responsive<number>
}

/**
 * Puts text and buttons over a picture, as at the top or the end of a
 * landing page. A shade between the two keeps the text readable over any
 * picture, and everything inside takes its dark look, whatever the theme.
 *
 * @param props - Native `div` attributes, the picture and where the contents go.
 *
 * @example
 * const view = (
 *   <Cover image={<Image priority src="/hills.jpg" alt="Hills at dawn" />}>
 *     <Section level={1} titleSize="display" title="Walk from hut to hut" />
 *   </Cover>
 * )
 */
export function Cover({
  image,
  placement = 'bottom',
  ratio = { base: 4 / 5, medium: 2 },
  className,
  style,
  children,
  ...props
}: CoverProps) {
  return (
    <div
      className={joinClassNames(styles.root, responsive.root, className)}
      data-placement={placement}
      style={{ ...toVariables('ratio', ratio, String), ...style }}
      {...props}>
      <div className={styles.image}>{image}</div>
      <div className={styles.content}>{children}</div>
    </div>
  )
}
