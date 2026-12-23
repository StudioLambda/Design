import { Grid, Item, Reveal, Section, Skeleton, Tile } from '@studiolambda/design'
import { catalogue, type Entry } from 'docs:catalogue'
import { LazyPreview } from 'docs:components/LazyPreview'
import { toStageName } from 'docs:components/Specimen'
import { toStageStyle } from 'docs:components/Stage'
import { recipes } from 'docs:recipes'
import styles from './OverviewPage.module.css'

/**
 * Renders the gallery: every component, running, as a way into its
 * page, in one section for each purpose, and then the recipes. Each one
 * loads when it is scrolled into view.
 */
export function OverviewPage() {
  return (
    <Section
      level={1}
      title="Design system"
      description="React components in black, white and opacity. Every one here is running."
      gap="section">
      {catalogue.map((group) => (
        <Section key={group.title} title={group.title} description={group.summary}>
          <ul className={styles.gallery}>
            {group.entries.map((entry) => (
              <Piece key={entry.path} entry={entry} />
            ))}
          </ul>
        </Section>
      ))}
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
 * Renders a component of the gallery, as a link to its page.
 */
function Piece({ entry }: { readonly entry: Entry }) {
  return (
    <Tile
      as="li"
      className={styles.item}
      data-span={entry.span}
      title={entry.title}
      description={entry.summary}
      href={entry.path}
      stageStyle={toStageStyle(toStageName(entry))}>
      <Reveal
        lazy
        fallback={
          <Skeleton shape="block" className={styles.skeleton} style={{ height: entry.height }} />
        }>
        <LazyPreview name={entry.preview} />
      </Reveal>
    </Tile>
  )
}
