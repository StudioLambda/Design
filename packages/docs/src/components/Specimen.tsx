import { Fragment } from 'react'
import { Badge, Heading, Stack, Text } from '@studiolambda/design'
import { type Entry } from 'docs:catalogue'
import { Code } from 'docs:components/Code'
import { Stage } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import styles from './Specimen.module.css'

/**
 * Props for the Specimen component.
 */
export interface SpecimenProps {
  /**
   * The component on display.
   */
  readonly entry: Entry
}

/**
 * What the badge says about where a component runs.
 */
const environments = {
  server: 'Renders on the server, sends no JavaScript',
  fallback: 'Renders on the server, with a small script for older browsers',
  client: 'Client component',
}

/**
 * Renders the page of a component: its name, the component in both
 * themes, and then its examples and props.
 *
 * @param props - The component on display.
 */
export function Specimen({ entry }: SpecimenProps) {
  const { Content } = entry
  const { Preview, code } = getExample(entry.preview)

  return (
    <Stack gap="section">
      <Stack gap="large">
        <div className={styles.header}>
          <Stack gap="small">
            <Heading level={1}>{toBreakable(entry.title)}</Heading>
            <Text tone="soft">{entry.summary}</Text>
          </Stack>
          <Badge>{environments[entry.environment]}</Badge>
        </div>
        <Stage Preview={Preview} name={toStageName(entry)} hasThemes />
        <div className={styles.code}>
          <Code code={code} />
        </div>
      </Stack>
      <Content />
    </Stack>
  )
}

/**
 * Names the stage of a component, so that its stage in the gallery
 * turns into the one on its page.
 *
 * @param entry - The component on display.
 * @returns A name that is unique on every page.
 */
export function toStageName(entry: Entry) {
  return `stage-${entry.title}`
}

/**
 * Lets a long name such as SegmentedControl break between its words on
 * a narrow screen.
 */
function toBreakable(title: string) {
  return title.split(/(?=[A-Z])/).map((word) => (
    <Fragment key={word}>
      <wbr />
      {word}
    </Fragment>
  ))
}
