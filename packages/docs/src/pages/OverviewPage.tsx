import { Heading, Stack, Text, Tile } from '@studiolambda/design'
import { catalogue, type Entry } from 'docs:catalogue'
import { toStageName } from 'docs:components/Specimen'
import { toStageStyle } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import styles from './OverviewPage.module.css'

/**
 * Renders the gallery: every component, running, as a way into its
 * page, in one section for each purpose.
 */
export function OverviewPage() {
  return (
    <Stack gap="section">
      <Stack gap="small">
        <Heading level={1}>Design system</Heading>
        <Text tone="soft">
          React components in black, white and opacity. Every one here is running.
        </Text>
      </Stack>
      {catalogue.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <Stack gap="large">
            <Stack gap="small">
              <Heading level={2}>{group.title}</Heading>
              <Text tone="soft">{group.summary}</Text>
            </Stack>
            <ul className={styles.gallery}>
              {group.entries.map((entry) => (
                <Piece key={entry.path} entry={entry} />
              ))}
            </ul>
          </Stack>
        </section>
      ))}
    </Stack>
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
