import { type ComponentProps } from 'react'
import { joinClassNames } from 'design:joinClassNames'
import styles from './Container.module.css'

/**
 * Props for the Container component, extending the native `div`
 * attributes, including `ref`.
 *
 * @example
 * const props: ContainerProps = { as: 'main', size: 'reading' }
 * const view = <Container {...props} />
 */
export interface ContainerProps extends ComponentProps<'div'> {
  /**
   * Element to render. Use `main` around the content of a page, which
   * has only one. Defaults to `div`.
   *
   * @example
   * const view = <Container as="main">Writing</Container>
   */
  readonly as?: 'div' | 'main' | 'section' | 'article' | 'aside' | 'header' | 'footer'

  /**
   * The most room the content takes: `reading` for a column of text,
   * `wide` for a gallery or a landing page, `app` for one with a Sidebar,
   * and `full` for no limit. Defaults to `wide`.
   *
   * @example
   * const view = <Container size="reading">A long article</Container>
   */
  readonly size?: 'reading' | 'wide' | 'app' | 'full'

  /**
   * Where the content is in the window. With `center` it is in the middle,
   * for a page that is one thing, such as a sign-in or an error. Taller
   * content starts at the top and scrolls. Defaults to `start`.
   *
   * @example
   * const view = <Container as="main" placement="center">Sign in</Container>
   */
  readonly placement?: 'start' | 'center'
}

/**
 * Centers the content of a page, clear of the sides of the screen and of
 * its notch. Responsive props inside it follow its width.
 *
 * The margins are there once: a Container inside another one or inside
 * an AppShell adds none. For the width of one thing on the page, such as
 * a form, use the `size` of Box.
 *
 * @param props - Native `div` attributes, element, size and placement.
 *
 * @example
 * const view = (
 *   <Container as="main" size="reading">
 *     <Heading level={1}>Writing</Heading>
 *   </Container>
 * )
 */
export function Container({
  as = 'div',
  size = 'wide',
  placement = 'start',
  className,
  ...props
}: ContainerProps) {
  // Every element here takes the same attributes, which its type cannot say.
  const Element = as as 'div'

  return (
    <Element
      className={joinClassNames(styles.root, className)}
      data-size={size}
      data-placement={placement}
      {...props}
    />
  )
}
