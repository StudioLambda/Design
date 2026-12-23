import { Heading, Stack, Text } from '@studiolambda/design'
import { catalogue } from 'docs:catalogue'
import { toStageName } from 'docs:components/Specimen'
import { Stage } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import styles from './OverviewPage.module.css'

/**
 * Renders the gallery: every component, running, as a way into its
 * page. The pieces are inert here, so each one is a single link.
 */
export function OverviewPage() {
  return (
    <Stack gap="huge">
      <Stack gap="small">
        <Heading level={1}>Design system</Heading>
        <Text tone="soft">
          React components in black, white and opacity. Every one here is running.
        </Text>
      </Stack>
      <ul className={styles.gallery}>
        {catalogue
          .flatMap((group) => group.entries)
          .map(function (entry) {
            const { Preview } = getExample(entry.preview)

            return (
              <li key={entry.path} className={styles.item} data-span={entry.span}>
                <div className={styles.stage} inert>
                  <Stage Preview={Preview} name={toStageName(entry)} />
                </div>
                <div>
                  <Heading level={2} size="subhead">
                    <a className={styles.link} href={entry.path}>
                      {entry.title}
                    </a>
                  </Heading>
                  <Text size="small" tone="soft">
                    {entry.summary}
                  </Text>
                </div>
              </li>
            )
          })}
      </ul>
    </Stack>
  )
}
