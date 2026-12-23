import { Grid, Item, Section, Tile } from '@studiolambda/design'
import { catalogue, type Entry } from 'docs:catalogue'
import { toStageName } from 'docs:components/Specimen'
import { toStageStyle } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import { recipes } from 'docs:recipes'
import styles from './OverviewPage.module.css'

/**
 * Renders the gallery: every component, running, as a way into its
 * page, in one section for each purpose, and then the recipes.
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
  const { Preview } = getExample(entry.preview)

  return (
    <Tile
      as="li"
      className={styles.item}
      data-span={entry.span}
      title={entry.title}
      description={entry.summary}
      href={entry.path}
      stageStyle={toStageStyle(toStageName(entry))}>
      <Preview />
    </Tile>
  )
}
