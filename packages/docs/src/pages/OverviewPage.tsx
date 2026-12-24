import { Grid, Item, Reveal, Section, Skeleton, Tile } from '@studiolambda/design'
import { catalogue, type Entry } from 'docs:catalogue'
import { LazyPreview } from 'docs:components/LazyPreview'
import { toStageStyle } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import { recipes } from 'docs:recipes'
import { sites } from 'docs:sites'
import styles from './OverviewPage.module.css'

/**
 * Renders the gallery: every component, running, as a way into its
 * page, in one section for each purpose, and then the example sites and the
 * recipes. The first section is in the HTML, so it shows at once. The others load when they are
 * scrolled into view.
 */
export function OverviewPage() {
  return (
    <Section
      level={1}
      title="Design system"
      description="React components in black, white and opacity. Every one here is running."
      gap="section">
      {catalogue.map((group, index) => (
        <Section key={group.title} title={group.title} description={group.summary}>
          <ul className={styles.gallery}>
            {group.entries.map((entry) => (
              <Piece key={entry.path} entry={entry} isLazy={index > 0} />
            ))}
          </ul>
        </Section>
      ))}
      <Section
        title="Example sites"
        description="Whole pages of one invented company, made of these components and no CSS.">
        <Grid as="ul" columns="large" gap="small">
          {sites.map(({ path, title, summary }) => (
            <Item key={path} as="li" title={title} description={summary} href={path} />
          ))}
        </Grid>
      </Section>
      <Section title="Recipes" description="Parts of a page, made of these components and no CSS.">
        <Grid as="ul" columns="large" gap="small">
          {recipes.map(({ path, title, summary }) => (
            <Item key={path} as="li" title={title} description={summary} href={path} />
          ))}
        </Grid>
      </Section>
    </Section>
  )
}

/**
 * Props for the Piece component.
 */
interface PieceProps {
  /**
   * The component to show.
   */
  readonly entry: Entry

  /**
   * Whether it loads on scroll, and not with the page.
   */
  readonly isLazy: boolean
}

/**
 * Renders a component of the gallery, as a link to its page.
 */
function Piece({ entry, isLazy }: PieceProps) {
  const { Preview } = getExample(entry.preview)

  return (
    <Tile
      as="li"
      className={styles.item}
      data-span={entry.span}
      title={entry.title}
      description={entry.summary}
      href={entry.path}
      stageStyle={toStageStyle(entry.path)}>
      {isLazy ? (
        <Reveal
          lazy
          fallback={
            <Skeleton shape="block" className={styles.skeleton} style={{ height: entry.height }} />
          }>
          <LazyPreview name={entry.preview} />
        </Reveal>
      ) : (
        <Preview />
      )}
    </Tile>
  )
}
