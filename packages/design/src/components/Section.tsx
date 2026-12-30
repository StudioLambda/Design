import { useId, type ComponentProps, type ReactNode } from 'react'
import { Box } from 'design:components/Box'
import { Heading, type HeadingProps } from 'design:components/Heading'
import { Stack } from 'design:components/Stack'
import { Text } from 'design:components/Text'
import { type Responsive, type Space } from 'design:responsive'
import styles from './Section.module.css'

/**
 * Props for the Section component, extending the native `div` attributes,
 * including `ref`.
 *
 * @example
 * const props: SectionProps = { title: 'Members', children: 'Three people' }
 * const view = <Section {...props} />
 */
export interface SectionProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * Its heading, which also names it for screen readers.
   *
   * @example
   * const view = <Section title="Members" />
   */
  readonly title: ReactNode

  /**
   * Says more in a line or two, below the title. Defaults to nothing.
   *
   * @example
   * const view = <Section title="Members" description="Who can see this project." />
   */
  readonly description?: ReactNode

  /**
   * What goes before the words, or above them with `align="center"`: an
   * Avatar with `size="large"`, or an icon, which gets a round fill as large.
   * Defaults to nothing.
   *
   * @example
   * const view = <Section title="Ana Puig" media={<Avatar name="Ana Puig" size="large" aria-hidden />} />
   */
  readonly media?: ReactNode

  /**
   * What can be done here, at the end of the row of the title. It goes
   * below the title when there is no room. Defaults to nothing.
   *
   * @example
   * const view = <Section title="Members" actions={<Button>Invite</Button>} />
   */
  readonly actions?: ReactNode

  /**
   * Level of the title in the outline of the page. Use 1 for the page
   * itself, with its sections inside, and one more for each section
   * within another. Defaults to 2.
   *
   * @example
   * const view = <Section level={1} title="Projects" gap="section" />
   */
  readonly level?: 1 | 2 | 3 | 4 | 5 | 6

  /**
   * Visual size of the title, as in Heading. Use `body` inside a card, where
   * small actions leave the title in place. Defaults to that of its
   * level.
   *
   * @example
   * const view = <Section level={1} titleSize="display" title="Every repair, on time" />
   */
  readonly titleSize?: HeadingProps['size']

  /**
   * Where the title, the description and the actions go. With `center`
   * the actions are below the words, as on a landing page. The children
   * keep their own alignment. Defaults to `start`.
   *
   * @example
   * const view = <Section align="center" title="Try it" actions={<Button>Start</Button>} />
   */
  readonly align?: 'start' | 'center'

  /**
   * Space between the title and each of the children, from the space
   * tokens. Defaults to `large`.
   *
   * @example
   * const view = <Section title="Members" gap="medium" />
   */
  readonly gap?: Responsive<Space>
}

/**
 * Renders a titled part of a page, or the page itself with `level={1}`,
 * and spaces its children. It cannot tell how deep it is on its own, so
 * the caller sets the level.
 *
 * @param props - Native `div` attributes, the words and the gap.
 *
 * @example
 * const view = (
 *   <Section level={1} title="Lambda Query" actions={<Button>Edit</Button>} gap="section">
 *     <Section title="Members" description="Who can see this project.">
 *       <Text>Three people</Text>
 *     </Section>
 *   </Section>
 * )
 */
export function Section({
  title,
  description,
  media,
  actions,
  level = 2,
  titleSize,
  align = 'start',
  gap = 'large',
  children,
  ...props
}: SectionProps) {
  const titleId = useId()
  const isCentered = align === 'center'
  // The larger the title, the more room it needs around it.
  const isLarge = ['display', 'title'].includes(titleSize ?? (level === 1 ? 'title' : ''))
  const isSmall = titleSize === 'body' && !isCentered
  const smallClass = isSmall ? styles.small : undefined
  const titleClass = isCentered ? styles.centered : smallClass

  const words = (
    <Stack
      gap={isLarge ? 'medium' : 'small'}
      align={isCentered ? 'center' : 'stretch'}
      className={styles.words}>
      <Heading level={level} size={titleSize} id={titleId}>
        {title}
      </Heading>
      {description !== undefined && (
        <Box size={isCentered ? 'medium' : 'reading'}>
          <Text tone="soft">{description}</Text>
        </Box>
      )}
    </Stack>
  )

  return (
    <Stack as="section" gap={gap} aria-labelledby={titleId} {...props}>
      <Stack
        direction={isCentered ? 'column' : 'row'}
        align={isCentered || isSmall ? 'center' : 'end'}
        justify="between"
        gap={isCentered || isLarge ? 'large' : 'medium'}
        className={titleClass}>
        {media === undefined ? (
          words
        ) : (
          <Stack
            direction={isCentered ? 'column' : 'row'}
            align="center"
            wrap={false}
            className={styles.words}>
            <div className={styles.media}>{media}</div>
            {words}
          </Stack>
        )}
        {actions}
      </Stack>
      {children}
    </Stack>
  )
}
