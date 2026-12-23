import { Grid, GridItem, Heading, Stack, TableOfContents, Text } from '@studiolambda/design'

const headings = [
  { id: 'tools', text: 'What you need', depth: 2 },
  { id: 'wobble', text: 'Find the wobble', depth: 2 },
  { id: 'spokes', text: 'Turn the spokes', depth: 3 },
  { id: 'check', text: 'Check your work', depth: 2 },
]

export function TableOfContentsPreview() {
  return (
    <Grid columns={{ base: 1, medium: '1:2' }} gap="large">
      <GridItem sticky>
        <TableOfContents headings={headings} article="wheel" />
      </GridItem>
      <Stack as="section" id="wheel">
        <Heading level={2} size="subhead" id="tools">
          What you need
        </Heading>
        <Text>A spoke key that fits, and something that stays still beside the rim.</Text>
        <Heading level={2} size="subhead" id="wobble">
          Find the wobble
        </Heading>
        <Text>Spin the wheel and watch the gap. Mark where the rim comes closest.</Text>
        <Heading level={3} size="subhead" id="spokes">
          Turn the spokes
        </Heading>
        <Text>A quarter of a turn at a time. You can always do more.</Text>
        <Heading level={2} size="subhead" id="check">
          Check your work
        </Heading>
        <Text>Spin it again. When the gap stays the same, the wheel is true.</Text>
      </Stack>
    </Grid>
  )
}
