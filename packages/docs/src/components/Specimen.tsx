import { Fragment } from 'react'
import { Badge, Box, Section, Stack } from '@studiolambda/design'
import { type Entry } from 'docs:catalogue'
import { Code } from 'docs:components/Code'
import { Stage } from 'docs:components/Stage'
import { getExample } from 'docs:examples'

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
  const { Preview, code, file } = getExample(entry.preview)

  return (
    <Stack gap="section">
      <Section
        level={1}
        title={toBreakable(entry.title)}
        description={entry.summary}
        actions={<Badge>{environments[entry.environment]}</Badge>}>
        <Stage Preview={Preview} name={toStageName(entry)} hasThemes />
        <Box surface="panel" padding="none">
          <Code file={file} code={code} />
        </Box>
      </Section>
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
