import { type ReactNode } from 'react'
import { Box, Grid, GridItem, Heading, Stack, Text } from '@studiolambda/design'
import { Code } from 'docs:components/Code'
import { Stage } from 'docs:components/Stage'
import { getExample } from 'docs:examples'
import styles from './Example.module.css'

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
export function Example({ name, title, children }: ExampleProps) {
  const { Preview, code, file } = getExample(name)

  return (
    <Grid as="section" columns={{ base: 1, wide: '2:3' }} gap={{ base: 'large', wide: 'huge' }}>
      <GridItem sticky>
        <Stack gap="small">
          <Heading level={2}>{title}</Heading>
          <Text>{children}</Text>
        </Stack>
      </GridItem>
      <Box surface="panel" className={styles.panel}>
        <Stage Preview={Preview} />
        <Code file={file} code={code} />
      </Box>
    </Grid>
  )
}
