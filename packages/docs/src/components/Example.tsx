import { type ReactNode } from 'react'
import { Grid, GridItem, Heading, Stack, Text } from '@studiolambda/design'
import { Showcase } from 'docs:components/Showcase'
import { getExample } from 'docs:examples'

/**
 * Props for the Example component.
 */
export interface ExampleProps {
  /**
   * Name of the example, as in `examples/`.
   */
  readonly name: string

  /**
   * What the example shows, in a few words.
   */
  readonly title: string

  /**
   * Puts the example below its explanation, with all of the width, for what
   * takes another shape when it is narrow. Defaults to `false`.
   */
  readonly isWide?: boolean

  /**
   * When to use it, and what to watch for.
   */
  readonly children: ReactNode
}

/**
 * Renders an example beside its explanation, with the code that runs.
 *
 * @param props - The example and its explanation.
 *
 * @example
 * const view = (
 *   <Example name="ButtonDisabled" title="Disabled">
 *     Say nearby why it is not available.
 *   </Example>
 * )
 */
export function Example({ name, title, isWide = false, children }: ExampleProps) {
  const { Preview, code, file } = getExample(name)

  return (
    <Grid
      as="section"
      columns={isWide ? 1 : { base: 1, wide: '2:3' }}
      gap={isWide ? 'large' : { base: 'large', wide: 'huge' }}>
      <GridItem sticky>
        <Stack gap="small">
          <Heading level={2} size="subhead">
            {title}
          </Heading>
          <Text tone="soft">{children}</Text>
        </Stack>
      </GridItem>
      <Showcase Preview={Preview} file={file} code={code} />
    </Grid>
  )
}
